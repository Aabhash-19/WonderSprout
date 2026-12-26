import { NextResponse, type NextRequest } from "next/server";
import { getSessionSlots } from "@/lib/content/repository";
import { sendEnquiryNotifications } from "@/lib/email/send-enquiry-emails";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { verifyTurnstileToken } from "@/lib/security/turnstile";
import { insertEnquiryRecord } from "@/lib/supabase/enquiries";
import {
  enquiryPayloadSchema,
  normaliseEnquiryInput,
} from "@/lib/validation/enquiry";

const MAX_BODY_BYTES = 16 * 1024;

function extractClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(req: NextRequest) {
  try {
    const contentLengthHeader = req.headers.get("content-length");
    if (contentLengthHeader) {
      const length = Number(contentLengthHeader);
      if (!Number.isNaN(length) && length > MAX_BODY_BYTES) {
        return NextResponse.json(
          { ok: false, error: "Request payload exceeds maximum allowed size." },
          { status: 400 }
        );
      }
    }

    const rawText = await req.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Request payload exceeds maximum allowed size." },
        { status: 400 }
      );
    }

    let rawJson: unknown;
    try {
      rawJson = JSON.parse(rawText);
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    const parsed = enquiryPayloadSchema.safeParse(rawJson);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          ok: false,
          error: "Please check the highlighted form fields.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    // Reject obvious bot honeypot fills cleanly
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json(
        { ok: false, error: "Invalid submission." },
        { status: 400 }
      );
    }

    const normalised = normaliseEnquiryInput(parsed.data);

    // Validate preferredSession against active session windows if supplied
    if (normalised.preferredSession) {
      const activeSlots = await getSessionSlots();
      const matchedSlot = activeSlots.some(
        (slot) =>
          slot.label === normalised.preferredSession &&
          slot.status !== "not-currently-offered"
      );
      if (!matchedSlot) {
        return NextResponse.json(
          {
            ok: false,
            error: "Selected session window is not currently available.",
            fieldErrors: {
              preferredSession:
                "Please choose one of the published session windows or leave blank.",
            },
          },
          { status: 400 }
        );
      }
    }

    const clientIp = extractClientIp(req);
    const ipLimit = await checkRateLimit(clientIp, {
      scope: "enquiry-ip",
      maxRequests: 5,
      windowSeconds: 600,
    });

    if (!ipLimit.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many enquiry requests in a short period. Please wait a few minutes before trying again.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(ipLimit.retryAfterSeconds),
          },
        }
      );
    }

    const turnstileResult = await verifyTurnstileToken(
      parsed.data.turnstileToken,
      clientIp
    );

    if (!turnstileResult.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            turnstileResult.reason ||
            "Security verification failed. Please retry.",
          fieldErrors: {
            turnstileToken:
              turnstileResult.reason || "Please verify and try again.",
          },
        },
        { status: turnstileResult.misconfigured ? 503 : 400 }
      );
    }

    const duplicateLimit = await checkRateLimit(
      `${normalised.phoneE164}:${normalised.programmeInterest}`,
      {
        scope: "enquiry-dup",
        maxRequests: 1,
        windowSeconds: 60,
      }
    );

    if (!duplicateLimit.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "A matching enquiry was just received moments ago. Please wait a minute before resubmitting.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(duplicateLimit.retryAfterSeconds),
          },
        }
      );
    }

    const storageResult = await insertEnquiryRecord(normalised);
    if (!storageResult.ok || !storageResult.reference) {
      return NextResponse.json(
        {
          ok: false,
          error:
            storageResult.error ||
            "We could not record your enquiry right now. Please try again shortly.",
        },
        { status: storageResult.misconfigured ? 503 : 502 }
      );
    }

    // Send notifications; DB record remains preserved even if email provider fails
    const emailOutcome = await sendEnquiryNotifications(
      normalised,
      storageResult.reference
    );
    if (emailOutcome.skipped) {
      console.warn(
        "[enquiries] Lead persisted in Supabase; email notification skipped due to missing Resend env config",
        { reference: storageResult.reference }
      );
    } else if (!emailOutcome.staffNotified) {
      console.warn(
        "[enquiries] Lead persisted but staff notification email failed",
        {
          reference: storageResult.reference,
          errorCode: emailOutcome.errorCode || "unknown",
        }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        reference: storageResult.reference,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "An unexpected server error occurred. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}
