/**
 * Normalises parent phone numbers into E.164 format (+[country][number]).
 * - Supports explicit international numbers starting with "+" or "00" (10 to 15 digits).
 * - Defaults domestic 10-digit Indian mobile numbers (starting 6-9) or leading-0 11-digit
 *   numbers to +91 (WonderSprout launch market: Jamnagar, Gujarat, India).
 */
export function normalisePhoneToE164(rawInput: string): string | null {
  if (typeof rawInput !== "string") return null;

  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  // Reject control characters or unexpected letters
  if (/[\x00-\x1F\x7F]/.test(trimmed) || /[a-zA-Z]/.test(trimmed)) {
    return null;
  }

  let cleaned = trimmed.replace(/[\s\-().]/g, "");

  if (cleaned.startsWith("00")) {
    cleaned = `+${cleaned.slice(2)}`;
  }

  if (cleaned.startsWith("+")) {
    const digits = cleaned.slice(1);
    if (!/^[1-9][0-9]{9,14}$/.test(digits)) {
      return null;
    }
    // Additional Indian mobile sanity check if +91 is specified
    if (digits.startsWith("91") && digits.length !== 12) {
      return null;
    }
    return `+${digits}`;
  }

  // Strip a single leading trunk 0 for Indian mobile format (e.g. 09876543210)
  if (cleaned.startsWith("0") && cleaned.length === 11) {
    cleaned = cleaned.slice(1);
  }

  // 10-digit Indian mobile number starting 6-9
  if (/^[6-9][0-9]{9}$/.test(cleaned)) {
    return `+91${cleaned}`;
  }

  // 12-digit Indian number typed without '+' (e.g. 919876543210)
  if (/^91[6-9][0-9]{9}$/.test(cleaned)) {
    return `+${cleaned}`;
  }

  return null;
}

export function maskPhoneForLogs(phoneE164: string): string {
  if (!phoneE164 || phoneE164.length < 6) return "[redacted]";
  return `${phoneE164.slice(0, 4)}****${phoneE164.slice(-2)}`;
}
