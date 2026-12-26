import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { isDeployedProduction } from "@/lib/security/runtime-mode";
import type { NormalisedEnquiryRecord } from "@/lib/validation/enquiry";

export interface StoredEnquiryResult {
  ok: boolean;
  reference?: string;
  misconfigured?: boolean;
  error?: string;
}

function generateEnquiryReference(): string {
  const randomSuffix = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `WS-${randomSuffix}`;
}

async function storeLocalDevEnquiry(
  record: NormalisedEnquiryRecord,
  referenceCode: string,
  consentTimestamp: string
): Promise<StoredEnquiryResult> {
  const dataDir = path.join(process.cwd(), "data");
  const filePath = path.join(dataDir, "local-dev-enquiries.json");
  await fs.mkdir(dataDir, { recursive: true });

  let existing: Array<Record<string, unknown>> = [];
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) existing = parsed;
  } catch {
    // First enquiry file creation
  }

  existing.push({
    id: crypto.randomUUID(),
    reference_code: referenceCode,
    created_at: new Date().toISOString(),
    parent_name: record.parentName,
    phone_e164: record.phoneE164,
    email: record.email,
    child_age_band: record.childAgeBand,
    programme_interest: record.programmeInterest,
    preferred_session: record.preferredSession,
    message: record.message,
    contact_consent_at: consentTimestamp,
    source_path: record.sourcePath,
    status: "new",
  });

  await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf8");
  return { ok: true, reference: referenceCode };
}

export async function insertEnquiryRecord(
  record: NormalisedEnquiryRecord
): Promise<StoredEnquiryResult> {
  const rawUrl = process.env.SUPABASE_URL?.trim();
  const supabaseUrl = rawUrl
    ? rawUrl.replace(/\/rest\/v1\/?$/i, "").replace(/\/+$/, "")
    : undefined;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  const allowLocalFallback =
    !isDeployedProduction() && process.env.ENQUIRY_STORAGE_MODE === "local";

  const referenceCode = generateEnquiryReference();
  const consentTimestamp = new Date().toISOString();
  const retentionReviewDate = new Date(
    Date.now() + 180 * 24 * 60 * 60 * 1000
  )
    .toISOString()
    .slice(0, 10);

  if (!supabaseUrl || !serviceRoleKey) {
    if (allowLocalFallback) {
      return storeLocalDevEnquiry(record, referenceCode, consentTimestamp);
    }
    return {
      ok: false,
      misconfigured: true,
      error: "Enquiry database is not configured yet.",
    };
  }

  try {
    const supabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    const { error } = await supabase.from("enquiries").insert({
      reference_code: referenceCode,
      parent_name: record.parentName,
      phone_e164: record.phoneE164,
      email: record.email,
      child_age_band: record.childAgeBand,
      programme_interest: record.programmeInterest,
      preferred_session: record.preferredSession,
      message: record.message,
      contact_consent_at: consentTimestamp,
      source_path: record.sourcePath,
      status: "new",
      retention_review_at: retentionReviewDate,
    });

    if (error) {
      console.error("[enquiries] Supabase insert failed", {
        code: error.code,
        message: error.message,
        details: error.details,
        referenceCode,
      });
      return {
        ok: false,
        error: "Unable to record enquiry right now.",
      };
    }

    return { ok: true, reference: referenceCode };
  } catch (err) {
    console.error("[enquiries] Unexpected Supabase client error", {
      referenceCode,
      message: err instanceof Error ? err.message : "Unknown error",
    });
    return {
      ok: false,
      error: "Database service unavailable.",
    };
  }
}
