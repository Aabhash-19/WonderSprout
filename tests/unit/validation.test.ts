import { act, fireEvent, render, screen } from "@testing-library/react";
import { createElement } from "react";
import { describe, expect, it, vi } from "vitest";
import { TurnstileField } from "@/components/forms/TurnstileField";
import { sanitiseAnalyticsProps, trackEvent } from "@/lib/analytics/track";
import {
  filterActiveEvents,
  filterVerifiedTestimonials,
  mergeSiteSettings,
} from "@/lib/content/repository";
import { scrubSentryEvent } from "@/lib/monitoring/sentry";
import { isDeployedProduction } from "@/lib/security/runtime-mode";
import {
  enquiryPayloadSchema,
  normaliseEnquiryInput,
} from "@/lib/validation/enquiry";
import { maskPhoneForLogs, normalisePhoneToE164 } from "@/lib/validation/phone";

describe("Phone E.164 normalisation", () => {
  it("normalises 10-digit Indian mobile numbers to +91", () => {
    expect(normalisePhoneToE164("9876543210")).toBe("+919876543210");
    expect(normalisePhoneToE164("098765-43210")).toBe("+919876543210");
    expect(normalisePhoneToE164("+91 98765 43210")).toBe("+919876543210");
    expect(normalisePhoneToE164("0091 98765 43210")).toBe("+919876543210");
  });

  it("supports valid international E.164 numbers", () => {
    expect(normalisePhoneToE164("+44 7911 123456")).toBe("+447911123456");
    expect(normalisePhoneToE164("+1 (415) 555-2671")).toBe("+14155552671");
  });

  it("rejects invalid, short, alphabetic, or control-character strings", () => {
    expect(normalisePhoneToE164("12345")).toBeNull();
    expect(normalisePhoneToE164("98765abcde")).toBeNull();
    expect(normalisePhoneToE164("+9198765")).toBeNull();
    expect(normalisePhoneToE164("9876543210\x00")).toBeNull();
  });

  it("masks phone numbers for redacted logging", () => {
    expect(maskPhoneForLogs("+919876543210")).toBe("+919****10");
  });
});

describe("Enquiry Zod validation", () => {
  const validBase = {
    parentName: "  Ananya Patel ",
    phone: "98765 43210",
    email: "Ananya@Example.COM",
    childAgeBand: "18 months - 2 years",
    programme: "Toddlers",
    preferredSession: "9:30 AM - 11:30 AM",
    message: "We would like to arrange a studio visit next week.",
    consent: true,
    turnstileToken: "valid-token",
    sourcePath: "/programmes/toddlers",
    website: "",
  };

  it("accepts valid enquiry and normalises parent name, phone and email", () => {
    const parsed = enquiryPayloadSchema.safeParse(validBase);
    expect(parsed.success).toBe(true);
    if (!parsed.success) return;

    const normalised = normaliseEnquiryInput(parsed.data);
    expect(normalised.parentName).toBe("Ananya Patel");
    expect(normalised.phoneE164).toBe("+919876543210");
    expect(normalised.email).toBe("ananya@example.com");
  });

  it("rejects missing consent, invalid age band, oversized message, and control characters", () => {
    expect(
      enquiryPayloadSchema.safeParse({ ...validBase, consent: false }).success
    ).toBe(false);
    expect(
      enquiryPayloadSchema.safeParse({ ...validBase, childAgeBand: "10 years" })
        .success
    ).toBe(false);
    expect(
      enquiryPayloadSchema.safeParse({
        ...validBase,
        message: "a".repeat(1001),
      }).success
    ).toBe(false);
    expect(
      enquiryPayloadSchema.safeParse({
        ...validBase,
        parentName: "Bad\x07Name",
      }).success
    ).toBe(false);
  });
});

describe("Privacy, analytics & CMS mappers", () => {
  it("strips personal data keys from analytics props", () => {
    const safe = sanitiseAnalyticsProps({
      programme: "Toddlers",
      parentName: "Secret Parent",
      phone: "+919876543210",
      email: "a@b.com",
      message: "Private note",
    });

    expect(safe).toEqual({ programme: "Toddlers" });
    expect(safe).not.toHaveProperty("parentName");
    expect(safe).not.toHaveProperty("phone");
    expect(safe).not.toHaveProperty("email");
  });

  it("forwards sanitised events to window.gtag without throwing", () => {
    const gtagMock = vi.fn();
    window.gtag = gtagMock;
    try {
      trackEvent("enquiry_submit_success", {
        programme: "Toddlers",
        ageBand: "18 months - 2 years",
        parentName: "Should Strip",
        phone: "+919876543210",
      });

      expect(gtagMock).toHaveBeenCalledTimes(1);
      expect(gtagMock).toHaveBeenCalledWith("event", "enquiry_submit_success", {
        programme: "Toddlers",
        ageBand: "18 months - 2 years",
      });

      window.gtag = () => {
        throw new Error("Simulated analytics error");
      };
      expect(() =>
        trackEvent("directions_click", { ctaLocation: "footer" })
      ).not.toThrow();
    } finally {
      delete window.gtag;
    }
  });

  it("scrubs sensitive fields from Sentry payloads", () => {
    const scrubbed = scrubSentryEvent({
      user: { email: "parent@example.com", ip_address: "1.2.3.4" },
      request: {
        cookies: { sid: "abc" },
        headers: { "x-forwarded-for": "1.2.3.4", "content-type": "application/json" },
        data: { parentName: "Secret", phone: "+919876543210", programme: "Nursery" },
      },
    } as never);

    expect(scrubbed.user?.email).toBeUndefined();
    expect(scrubbed.user?.ip_address).toBeUndefined();
    expect(scrubbed.request?.cookies).toBeUndefined();
    expect((scrubbed.request?.headers as Record<string, string>)["x-forwarded-for"]).toBe(
      "[Filtered]"
    );
    expect((scrubbed.request?.data as Record<string, string>).parentName).toBe(
      "[Filtered]"
    );
    expect((scrubbed.request?.data as Record<string, string>).programme).toBe(
      "Nursery"
    );
  });

  it("never exposes unverified testimonials or past/archived events", () => {
    const testimonials = filterVerifiedTestimonials([
      {
        id: "1",
        quote: "Draft quote",
        parentDisplayName: "Parent A",
        permissionConfirmed: false,
        date: "2026-12-01",
        publicationStatus: "published",
      },
      {
        id: "2",
        quote: "Verified quote",
        parentDisplayName: "Parent B",
        permissionConfirmed: true,
        date: "2026-12-10",
        publicationStatus: "published",
      },
    ]);
    expect(testimonials).toHaveLength(1);
    expect(testimonials[0]?.id).toBe("2");

    const events = filterActiveEvents(
      [
        {
          id: "past",
          slug: "past",
          title: "Past workshop",
          cadenceLabel: "Old",
          dateTime: "2025-01-10T10:00:00Z",
          endDateTime: "2025-01-10T12:00:00Z",
          eventType: "Parent Workshop",
          audience: "Parents",
          summary: "Old",
          registrationLabel: "Closed",
          status: "upcoming",
        },
        {
          id: "active",
          slug: "active",
          title: "Open visit",
          cadenceLabel: "By enquiry",
          dateTime: null,
          endDateTime: null,
          eventType: "Open Visit",
          audience: "Parents",
          summary: "Open",
          registrationLabel: "Enquire Now",
          status: "open",
        },
      ],
      new Date("2026-12-20T12:00:00Z")
    );
    expect(events.map((e) => e.id)).toEqual(["active"]);

    const settings = mergeSiteSettings({ phone: "" });
    expect(settings.phone).toBeNull();
  });

  it("blocks local bypasses whenever deployed production env is set", () => {
    const prevVercel = process.env.VERCEL_ENV;
    const prevUrl = process.env.NEXT_PUBLIC_SITE_URL;
    try {
      process.env.VERCEL_ENV = "production";
      expect(isDeployedProduction()).toBe(true);

      delete process.env.VERCEL_ENV;
      process.env.NEXT_PUBLIC_SITE_URL = "https://wondersprout.in";
      expect(isDeployedProduction()).toBe(true);

      process.env.NEXT_PUBLIC_SITE_URL = "http://127.0.0.1:3100";
      expect(isDeployedProduction()).toBe(false);
    } finally {
      process.env.VERCEL_ENV = prevVercel;
      process.env.NEXT_PUBLIC_SITE_URL = prevUrl;
    }
  });

  it("renders Turnstile immediately on remount across client navigation and handles retry on error", () => {
    let capturedOpts: {
      callback?: (token: string) => void;
      "error-callback"?: (code?: string) => void;
    } = {};

    const renderMock = vi.fn((_el, opts) => {
      capturedOpts = opts;
      return "widget-1";
    });
    const resetMock = vi.fn();
    const removeMock = vi.fn();

    window.turnstile = {
      render: renderMock,
      reset: resetMock,
      remove: removeMock,
    };

    try {
      const onTokenChange = vi.fn();
      const firstMount = render(
        createElement(TurnstileField, {
          siteKey: "0x4AAAAAAG5OHns2E49-8ueZ",
          onTokenChange,
          resetSignal: 0,
        })
      );
      expect(renderMock).toHaveBeenCalledTimes(1);

      // Simulate client-side navigation unmount then remount when window.turnstile is already loaded
      firstMount.unmount();
      expect(removeMock).toHaveBeenCalledWith("widget-1");

      render(
        createElement(TurnstileField, {
          siteKey: "0x4AAAAAAG5OHns2E49-8ueZ",
          onTokenChange,
          resetSignal: 0,
        })
      );
      expect(renderMock).toHaveBeenCalledTimes(2);

      // Simulate error callback (e.g. 600010) and retry button click
      act(() => {
        capturedOpts["error-callback"]?.("600010");
      });
      const retryBtn = screen.getByRole("button", { name: /retry verification/i });
      expect(retryBtn.tagName).toBe("BUTTON");
      fireEvent.click(retryBtn);
      expect(resetMock).toHaveBeenCalledWith("widget-1");
    } finally {
      delete window.turnstile;
    }
  });
});
