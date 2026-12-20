import { z } from "zod";
import { normalisePhoneToE164 } from "./phone";

export const APPROVED_AGE_BANDS = [
  "18 months - 2 years",
  "2 - 3 years",
  "3 - 4 years",
  "4 - 5 years",
  "5 - 6 years",
] as const;

export const APPROVED_PROGRAMMES = [
  "Toddlers",
  "Play Group",
  "Pre-Nursery",
  "Nursery",
  "Kindergarten",
  "Not sure",
] as const;

export const APPROVED_SESSION_OPTIONS = [
  "7:30 AM - 9:30 AM",
  "9:30 AM - 11:30 AM",
  "11:30 AM - 1:30 PM",
  "4:00 PM - 6:00 PM",
  "6:00 PM - 8:00 PM",
] as const;

const CONTROL_CHAR_REGEX = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/;

function hasNoControlChars(value: string): boolean {
  return !CONTROL_CHAR_REGEX.test(value);
}

export const enquiryPayloadSchema = z.object({
  parentName: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer.")
    .refine(hasNoControlChars, "Name contains unsupported characters."),
  phone: z
    .string()
    .trim()
    .min(
      10,
      "Please enter a valid 10-digit Indian mobile number or international number with country code (e.g. +91 98765 43210)."
    )
    .max(24, "Phone number is too long.")
    .refine(
      (val) => normalisePhoneToE164(val) !== null,
      "Please enter a valid 10-digit Indian mobile number or international number with country code (e.g. +91 98765 43210)."
    ),
  email: z
    .string()
    .trim()
    .max(254, "Email address is too long.")
    .refine(hasNoControlChars, "Email contains unsupported characters.")
    .refine(
      (val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
      "Please enter a valid email address or leave this field blank."
    )
    .optional()
    .default(""),
  childAgeBand: z.enum(APPROVED_AGE_BANDS, {
    message: "Please select your child's age band.",
  }),
  programme: z.enum(APPROVED_PROGRAMMES, {
    message: "Please choose a programme or select 'Not sure'.",
  }),
  preferredSession: z
    .string()
    .trim()
    .max(120, "Preferred session value is too long.")
    .refine(hasNoControlChars, "Session value contains unsupported characters.")
    .optional()
    .default(""),
  message: z
    .string()
    .trim()
    .max(1000, "Please keep your message within 1,000 characters.")
    .refine(hasNoControlChars, "Message contains unsupported control characters.")
    .optional()
    .default(""),
  consent: z
    .boolean()
    .refine(
      (val) => val === true,
      "Please confirm consent so the WonderSprout team may contact you regarding this enquiry."
    ),
  turnstileToken: z
    .string()
    .trim()
    .min(1, "Please complete the verification check before submitting."),
  sourcePath: z
    .string()
    .trim()
    .max(300, "Source path is too long.")
    .optional()
    .default("/contact"),
  // Honeypot field: must remain empty
  website: z.string().max(200).optional().default(""),
});

export type EnquiryFormPayload = z.infer<typeof enquiryPayloadSchema>;

export interface NormalisedEnquiryRecord {
  parentName: string;
  phoneE164: string;
  email: string | null;
  childAgeBand: (typeof APPROVED_AGE_BANDS)[number];
  programmeInterest: (typeof APPROVED_PROGRAMMES)[number];
  preferredSession: string | null;
  message: string | null;
  sourcePath: string;
}

export function normaliseEnquiryInput(
  parsed: EnquiryFormPayload
): NormalisedEnquiryRecord {
  const phoneE164 = normalisePhoneToE164(parsed.phone);
  if (!phoneE164) {
    throw new Error("Invalid phone number after validation");
  }

  const cleanSourcePath = parsed.sourcePath.startsWith("/")
    ? parsed.sourcePath.slice(0, 300)
    : "/";

  return {
    parentName: parsed.parentName.replace(/\s+/g, " ").trim(),
    phoneE164,
    email: parsed.email ? parsed.email.toLowerCase() : null,
    childAgeBand: parsed.childAgeBand,
    programmeInterest: parsed.programme,
    preferredSession: parsed.preferredSession || null,
    message: parsed.message || null,
    sourcePath: cleanSourcePath,
  };
}
