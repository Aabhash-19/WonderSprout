import type { ErrorEvent } from "@sentry/nextjs";

const SENSITIVE_KEYS = new Set([
  "parentname",
  "parent_name",
  "phone",
  "phone_e164",
  "email",
  "message",
  "turnstiletoken",
  "authorization",
  "cookie",
  "set-cookie",
  "x-forwarded-for",
  "x-real-ip",
]);

function scrubRecord(input: unknown): unknown {
  if (Array.isArray(input)) {
    return input.map(scrubRecord);
  }
  if (input && typeof input === "object") {
    const output: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(input as Record<string, unknown>)) {
      if (SENSITIVE_KEYS.has(key.toLowerCase())) {
        output[key] = "[Filtered]";
      } else {
        output[key] = scrubRecord(value);
      }
    }
    return output;
  }
  return input;
}

/**
 * Scrubs personal parent/enquiry data and request headers from Sentry events
 * prior to transmission (Section 17).
 */
export function scrubSentryEvent(event: ErrorEvent): ErrorEvent {
  if (event.user) {
    delete event.user.email;
    delete event.user.ip_address;
    delete event.user.username;
  }
  if (event.request) {
    delete event.request.cookies;
    if (event.request.headers) {
      event.request.headers = scrubRecord(event.request.headers) as Record<
        string,
        string
      >;
    }
    if (event.request.data) {
      event.request.data = scrubRecord(event.request.data);
    }
  }
  if (event.extra) {
    event.extra = scrubRecord(event.extra) as Record<string, unknown>;
  }
  return event;
}
