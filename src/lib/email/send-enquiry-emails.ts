import { Resend } from "resend";
import type { NormalisedEnquiryRecord } from "@/lib/validation/enquiry";

export interface EmailDispatchResult {
  staffNotified: boolean;
  parentAcknowledged: boolean;
  skipped?: boolean;
  errorCode?: string;
}

export function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function sendEnquiryNotifications(
  record: NormalisedEnquiryRecord,
  referenceCode: string
): Promise<EmailDispatchResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL?.trim();
  const notifyEmail = process.env.ENQUIRY_NOTIFY_EMAIL?.trim();
  const notifyRecipients = notifyEmail
    ? notifyEmail
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
    : [];

  if (!apiKey || !fromEmail || notifyRecipients.length === 0) {
    console.warn("[email] Notification skipped due to missing config", {
      referenceCode,
      hasApiKey: Boolean(apiKey),
      hasFromEmail: Boolean(fromEmail),
      hasNotifyEmail: notifyRecipients.length > 0,
    });
    return {
      staffNotified: false,
      parentAcknowledged: false,
      skipped: true,
    };
  }

  const resend = new Resend(apiKey);
  let staffNotified = false;
  let parentAcknowledged = false;
  let errorCode: string | undefined;

  const safeParentName = escapeHtml(record.parentName);
  const safePhone = escapeHtml(record.phoneE164);
  const safeEmail = record.email ? escapeHtml(record.email) : "Not provided";
  const safeAgeBand = escapeHtml(record.childAgeBand);
  const safeProgramme = escapeHtml(record.programmeInterest);
  const safeSession = record.preferredSession
    ? escapeHtml(record.preferredSession)
    : "No specific slot selected";
  const safeMessage = record.message
    ? escapeHtml(record.message).replaceAll("\n", "<br />")
    : "No message provided";
  const safeSource = escapeHtml(record.sourcePath);

  try {
    const staffResult = await resend.emails.send({
      from: fromEmail,
      to:
        notifyRecipients.length === 1
          ? notifyRecipients[0]
          : notifyRecipients,
      subject: `[WonderSprout Enquiry ${referenceCode}] ${record.programmeInterest} (${record.childAgeBand})`,
      html: `
        <div style="font-family: sans-serif; color: #29232B; max-width: 600px; line-height: 1.5;">
          <h2 style="color: #64105D;">New Admissions / Visit Enquiry (${escapeHtml(referenceCode)})</h2>
          <table style="border-collapse: collapse; width: 100%; margin: 16px 0;">
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Parent / Guardian</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${safeParentName}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Phone / WhatsApp</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${safePhone}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Email</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${safeEmail}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Child Age Band</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${safeAgeBand}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Programme Interest</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${safeProgramme}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Preferred Session</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${safeSession}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Page Path</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${safeSource}</td></tr>
          </table>
          <p><strong>Parent Message:</strong></p>
          <p style="background: #FFF9EC; padding: 12px; border-radius: 8px;">${safeMessage}</p>
        </div>
      `,
    });

    staffNotified = !staffResult.error;
    if (staffResult.error) {
      errorCode = staffResult.error.name;
      console.error("[email] Staff notification failed", {
        referenceCode,
        errorName: staffResult.error.name,
        errorMessage: staffResult.error.message,
        statusCode:
          "statusCode" in staffResult.error
            ? staffResult.error.statusCode
            : undefined,
      });
    }
  } catch (err) {
    errorCode = "dispatch_exception";
    console.error("[email] Unexpected error dispatching staff notification", {
      referenceCode,
      message: err instanceof Error ? err.message : "Unknown error",
    });
  }

  if (record.email) {
    try {
      const parentResult = await resend.emails.send({
        from: fromEmail,
        to: record.email,
        subject: `We received your WonderSprout enquiry (${referenceCode})`,
        html: `
          <div style="font-family: sans-serif; color: #29232B; max-width: 600px; line-height: 1.6;">
            <h2 style="color: #64105D;">Thank you, ${safeParentName}</h2>
            <p>We have received your enquiry for <strong>WonderSprout — Learning Studio for Toddlers</strong>.</p>
            <p><strong>Reference number:</strong> ${escapeHtml(referenceCode)}<br/>
            <strong>Age band:</strong> ${safeAgeBand}<br/>
            <strong>Programme interest:</strong> ${safeProgramme}</p>
            <p>A member of our team will review your request and follow up using the contact details you shared to discuss programme availability, timings, or arranging a studio visit.</p>
            <p style="color: #665E66; font-size: 13px;">This email confirms receipt of your enquiry only and is not a confirmed session booking.</p>
          </div>
        `,
      });
      parentAcknowledged = !parentResult.error;
      if (parentResult.error) {
        console.warn("[email] Optional parent acknowledgement skipped/failed", {
          referenceCode,
          errorName: parentResult.error.name,
          errorMessage: parentResult.error.message,
        });
      }
    } catch (err) {
      console.warn("[email] Unexpected error on optional parent acknowledgement", {
        referenceCode,
        message: err instanceof Error ? err.message : "Unknown error",
      });
    }
  }

  return {
    staffNotified,
    parentAcknowledged,
    ...(errorCode ? { errorCode } : {}),
  };
}
