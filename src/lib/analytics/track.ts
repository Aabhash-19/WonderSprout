"use client";

export type AnalyticsEventName =
  | "enquiry_start"
  | "enquiry_submit_success"
  | "enquiry_submit_error"
  | "click_call"
  | "click_whatsapp"
  | "arrange_visit_click"
  | "programme_view"
  | "directions_click";

const ALLOWED_SAFE_KEYS = new Set([
  "programme",
  "ageBand",
  "sourcePath",
  "reason",
  "ctaLocation",
]);

/**
 * Strips any unexpected keys so parent names, phone numbers, emails, messages,
 * or child identifiers are never dispatched in analytics payloads (Section 18).
 */
export function sanitiseAnalyticsProps(
  props?: Record<string, string | number | boolean | undefined>
): Record<string, string | number | boolean> {
  if (!props) return {};
  const clean: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(props)) {
    if (ALLOWED_SAFE_KEYS.has(key) && value !== undefined && value !== "") {
      clean[key] = typeof value === "string" ? value.slice(0, 100) : value;
    }
  }
  return clean;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    plausible?: (
      eventName: string,
      options?: { props?: Record<string, string | number | boolean> }
    ) => void;
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  props?: Record<string, string | number | boolean | undefined>
): void {
  if (typeof window === "undefined") return;
  const safeProps = sanitiseAnalyticsProps(props);

  if (typeof window.gtag === "function") {
    try {
      window.gtag("event", eventName, safeProps);
    } catch {
      // Never throw from analytics
    }
  }

  if (typeof window.plausible === "function") {
    try {
      window.plausible(eventName, { props: safeProps });
    } catch {
      // Never throw from analytics
    }
  }
}
