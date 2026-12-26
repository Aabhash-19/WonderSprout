import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resetMemoryRateLimiterForTests } from "@/lib/security/rate-limit";

const mockInsert = vi.fn();
const mockSendEmail = vi.fn();

vi.mock("@supabase/supabase-js", () => ({
  createClient: () => ({
    from: () => ({
      insert: mockInsert,
    }),
  }),
}));

vi.mock("resend", () => ({
  Resend: class {
    emails = {
      send: mockSendEmail,
    };
  },
}));

import { POST } from "@/app/api/enquiries/route";

function makeRequest(body: unknown, headers: Record<string, string> = {}) {
  return new NextRequest("http://localhost:3000/api/enquiries", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": "203.0.113.10",
      ...headers,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

const validPayload = {
  parentName: "Rhea Shah",
  phone: "9876543210",
  email: "rhea@example.com",
  childAgeBand: "2 - 3 years",
  programme: "Play Group",
  preferredSession: "9:30 AM - 11:30 AM",
  message: "Interested in learning about morning batches.",
  consent: true,
  turnstileToken: "cf-test-token",
  sourcePath: "/programmes/play-group",
  website: "",
};

describe("POST /api/enquiries integration", () => {
  const originalEnv = { ...process.env };
  const originalFetch = global.fetch;

  beforeEach(() => {
    resetMemoryRateLimiterForTests();
    vi.clearAllMocks();

    process.env.SUPABASE_URL = "https://mock.supabase.co";
    process.env.SUPABASE_SERVICE_ROLE_KEY = "service-role-secret";
    process.env.TURNSTILE_SECRET_KEY = "turnstile-secret";
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.ENQUIRY_FROM_EMAIL = "studio@wondersprout.test";
    process.env.ENQUIRY_NOTIFY_EMAIL = "admissions@wondersprout.test";

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true }),
    }) as unknown as typeof fetch;

    mockInsert.mockResolvedValue({ error: null });
    mockSendEmail.mockResolvedValue({ data: { id: "email-1" }, error: null });
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    global.fetch = originalFetch;
  });

  it("inserts valid enquiry into Supabase, sends staff & parent emails, and returns 201", async () => {
    const res = await POST(makeRequest(validPayload));
    const json = await res.json();

    expect(res.status).toBe(201);
    expect(json.ok).toBe(true);
    expect(json.reference).toMatch(/^WS-[A-F0-9]{6}$/);

    expect(mockInsert).toHaveBeenCalledTimes(1);
    expect(mockInsert.mock.calls[0][0]).toMatchObject({
      parent_name: "Rhea Shah",
      phone_e164: "+919876543210",
      email: "rhea@example.com",
      child_age_band: "2 - 3 years",
      programme_interest: "Play Group",
      preferred_session: "9:30 AM - 11:30 AM",
      status: "new",
    });

    // Staff notification + parent acknowledgement
    expect(mockSendEmail).toHaveBeenCalledTimes(2);
  });

  it("preserves DB record and still succeeds when email delivery fails", async () => {
    mockSendEmail.mockResolvedValue({
      data: null,
      error: { name: "validation_error", message: "Upstream fail" },
    });

    const res = await POST(makeRequest(validPayload));
    const json = await res.json();

    expect(res.status).toBe(201);
    expect(json.ok).toBe(true);
    expect(mockInsert).toHaveBeenCalledTimes(1);
  });

  it("returns 400 with field errors when payload validation fails", async () => {
    const res = await POST(
      makeRequest({
        ...validPayload,
        phone: "123",
        consent: false,
      })
    );
    const json = await res.json();

    expect(res.status).toBe(400);
    expect(json.ok).toBe(false);
    expect(json.fieldErrors).toHaveProperty("phone");
    expect(json.fieldErrors).toHaveProperty("consent");
    expect(mockInsert).not.toHaveBeenCalled();
  });

  it("rejects honeypot submissions, unknown session slots, and oversized payloads", async () => {
    const resHoneypot = await POST(
      makeRequest({ ...validPayload, website: "http://spam.example" })
    );
    expect(resHoneypot.status).toBe(400);

    const resBadSession = await POST(
      makeRequest({ ...validPayload, preferredSession: "11:00 PM - 1:00 AM" })
    );
    expect(resBadSession.status).toBe(400);

    const resOversize = await POST(
      makeRequest({ ...validPayload, message: "x".repeat(20000) })
    );
    expect(resOversize.status).toBe(400);
  });

  it("rejects invalid Turnstile verification", async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: false, "error-codes": ["invalid-input-response"] }),
    }) as unknown as typeof fetch;

    const res = await POST(makeRequest(validPayload));
    expect(res.status).toBe(400);
    expect(mockInsert).not.toHaveBeenCalled();
  });

  it("enforces duplicate submission & IP rate limits with 429", async () => {
    const first = await POST(makeRequest(validPayload));
    expect(first.status).toBe(201);

    const duplicate = await POST(makeRequest(validPayload));
    expect(duplicate.status).toBe(429);
    expect(duplicate.headers.get("Retry-After")).toBeTruthy();
  });

  it("does not lock out subsequent valid retry with 429 when Turnstile fails first", async () => {
    global.fetch = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: false, "error-codes": ["timeout-or-duplicate"] }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true }),
      }) as unknown as typeof fetch;

    const failedAttempt = await POST(makeRequest(validPayload));
    expect(failedAttempt.status).toBe(400);
    expect(mockInsert).not.toHaveBeenCalled();

    const validRetry = await POST(makeRequest(validPayload));
    expect(validRetry.status).toBe(201);
    expect(mockInsert).toHaveBeenCalledTimes(1);
  });

  it("supports comma-separated ENQUIRY_NOTIFY_EMAIL recipients", async () => {
    process.env.ENQUIRY_NOTIFY_EMAIL = "lead1@example.com, lead2@example.com";
    const res = await POST(makeRequest(validPayload));
    expect(res.status).toBe(201);
    expect(mockSendEmail.mock.calls[0][0].to).toEqual([
      "lead1@example.com",
      "lead2@example.com",
    ]);
  });

  it("returns sanitized 502 without leaking DB internals on insert error", async () => {
    mockInsert.mockResolvedValue({
      error: { code: "42501", message: "permission denied for internal schema" },
    });

    const res = await POST(makeRequest(validPayload));
    const json = await res.json();

    expect(res.status).toBe(502);
    expect(json.ok).toBe(false);
    expect(JSON.stringify(json)).not.toContain("permission denied");
    expect(JSON.stringify(json)).not.toContain("service-role-secret");
  });
});
