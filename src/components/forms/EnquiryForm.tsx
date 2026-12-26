"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useId, useRef, useState, type FormEvent } from "react";
import { ArrowRightIcon, CheckIcon, ShieldCheckIcon } from "@/components/icons/WonderIcons";
import { Button } from "@/components/ui/Button";
import { TurnstileField } from "@/components/forms/TurnstileField";
import { trackEvent } from "@/lib/analytics/track";
import {
  APPROVED_AGE_BANDS,
  APPROVED_PROGRAMMES,
  APPROVED_SESSION_OPTIONS,
  enquiryPayloadSchema,
} from "@/lib/validation/enquiry";

interface EnquiryFormProps {
  defaultProgramme?: (typeof APPROVED_PROGRAMMES)[number];
  defaultAgeBand?: (typeof APPROVED_AGE_BANDS)[number];
  defaultSession?: string;
  turnstileSiteKey?: string;
  turnstileDevBypass?: boolean;
  ctaLabel?: string;
}

type FieldErrors = Partial<
  Record<
    | "parentName"
    | "phone"
    | "email"
    | "childAgeBand"
    | "programme"
    | "preferredSession"
    | "message"
    | "consent"
    | "turnstileToken",
    string
  >
>;

const AGE_TO_PROGRAMME: Record<string, (typeof APPROVED_PROGRAMMES)[number]> = {
  "18 months - 2 years": "Toddlers",
  "2 - 3 years": "Play Group",
  "3 - 4 years": "Pre-Nursery",
  "4 - 5 years": "Nursery",
  "5 - 6 years": "Kindergarten",
};

export function EnquiryForm({
  defaultProgramme = "Toddlers",
  defaultAgeBand = "18 months - 2 years",
  defaultSession = "",
  turnstileSiteKey,
  turnstileDevBypass = false,
  ctaLabel = "Enquire Now",
}: EnquiryFormProps) {
  const pathname = usePathname();
  const baseId = useId();
  const hasTrackedStart = useRef(false);
  const errorBannerRef = useRef<HTMLDivElement | null>(null);

  const [parentName, setParentName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [childAgeBand, setChildAgeBand] = useState<string>(defaultAgeBand);
  const [programme, setProgramme] = useState<string>(defaultProgramme);
  const [preferredSession, setPreferredSession] = useState<string>(
    APPROVED_SESSION_OPTIONS.includes(
      defaultSession as (typeof APPROVED_SESSION_OPTIONS)[number]
    )
      ? defaultSession
      : ""
  );
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState(
    !turnstileSiteKey && turnstileDevBypass ? "dev-bypass-token" : ""
  );
  const [website, setWebsite] = useState("");
  const [resetSignal, setResetSignal] = useState(0);

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedReference, setSubmittedReference] = useState<string | null>(null);

  const handleFirstInteraction = () => {
    if (!hasTrackedStart.current) {
      hasTrackedStart.current = true;
      trackEvent("enquiry_start", { sourcePath: pathname || "/" });
    }
  };

  const handleTokenChange = useCallback((token: string) => {
    setTurnstileToken(token);
    setFieldErrors((prev) =>
      prev.turnstileToken ? { ...prev, turnstileToken: undefined } : prev
    );
  }, []);

  const handleAgeChange = (value: string) => {
    handleFirstInteraction();
    setChildAgeBand(value);
    const matched = AGE_TO_PROGRAMME[value];
    if (matched) {
      setProgramme(matched);
    }
    setFieldErrors((prev) => ({ ...prev, childAgeBand: undefined }));
  };

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    handleFirstInteraction();
    setSubmitError(null);

    const payload = {
      parentName,
      phone,
      email,
      childAgeBand,
      programme,
      preferredSession,
      message,
      consent,
      turnstileToken,
      sourcePath: pathname || "/",
      website,
    };

    const scrollToAlert = () => {
      requestAnimationFrame(() => {
        errorBannerRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      });
    };

    const parsed = enquiryPayloadSchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      const onlyTurnstileFailed = parsed.error.issues.every(
        (issue) => issue.path[0] === "turnstileToken"
      );
      setFieldErrors(nextErrors);
      setSubmitError("Please review the highlighted fields before submitting.");
      scrollToAlert();
      trackEvent("enquiry_submit_error", {
        reason: onlyTurnstileFailed ? "turnstile-missing" : "client-validation",
      });
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(parsed.data),
      });

      const body = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        reference?: string;
        error?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok || !body.ok) {
        if (body.fieldErrors) {
          setFieldErrors(body.fieldErrors);
        }
        setSubmitError(
          body.error ||
            "We could not submit your enquiry right now. Please try again."
        );
        scrollToAlert();
        setResetSignal((n) => n + 1);
        trackEvent("enquiry_submit_error", {
          reason: `http-${response.status}`,
        });
        return;
      }

      const refCode = body.reference || "WS-RECEIVED";
      setSubmittedReference(refCode);
      trackEvent("enquiry_submit_success", {
        programme,
        ageBand: childAgeBand,
        sourcePath: pathname || "/",
      });
    } catch {
      setSubmitError(
        "A network error interrupted your submission. Your entered details are still here — please try again."
      );
      scrollToAlert();
      trackEvent("enquiry_submit_error", { reason: "network-error" });
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedReference) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-[var(--wonder-leaf)]/40 bg-white p-6 shadow-[var(--shadow-soft)] sm:p-8"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--wonder-leaf-soft)] text-[var(--wonder-forest)]">
          <CheckIcon className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-2xl font-bold text-[var(--wonder-plum)]">
          Thank you — your enquiry is with us
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--wonder-ink)] sm:text-base">
          Your enquiry reference number is{" "}
          <strong className="rounded-md bg-[var(--wonder-sunshine-soft)] px-2 py-0.5 text-[var(--wonder-plum)]">
            {submittedReference}
          </strong>
          . A WonderSprout team member will review your interest in{" "}
          <strong>{programme}</strong> ({childAgeBand}) and follow up using the
          contact details you provided.
        </p>
        <p className="mt-3 text-xs text-[var(--wonder-muted)]">
          Please note: submitting an enquiry begins a conversation with our team and
          does not act as an automatic session booking.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href={`/thank-you?ref=${encodeURIComponent(submittedReference)}&programme=${encodeURIComponent(programme)}`}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[var(--wonder-forest)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--wonder-forest-dark)]"
          >
            <span>View Confirmation Summary</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => {
              setSubmittedReference(null);
              setMessage("");
              setConsent(false);
              setResetSignal((n) => n + 1);
            }}
            className="min-h-[44px] rounded-xl border border-[var(--wonder-ink)]/15 px-4 py-2 text-sm font-semibold text-[var(--wonder-ink)] hover:bg-[var(--wonder-cream)] cursor-pointer"
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[var(--wonder-ink)]/10 bg-white p-6 shadow-[var(--shadow-soft)] sm:p-8"
    >
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-[var(--wonder-plum)]">
          Admissions &amp; Visit Enquiry
        </h3>
        <p className="mt-1.5 text-sm text-[var(--wonder-muted)]">
          Share your contact details and preferred age band. Fields marked{" "}
          <span className="font-semibold text-[var(--wonder-plum)]">*</span> are
          required.
        </p>
      </div>

      {submitError && (
        <div
          ref={errorBannerRef}
          role="alert"
          className="mb-6 scroll-mt-24 rounded-2xl border border-[#9B1C31]/30 bg-[#FDF2F4] px-4 py-3 text-sm font-medium text-[#8C1629]"
        >
          {submitError}
        </div>
      )}

      {/* Honeypot anti-bot field hidden from assistive & sighted users */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${baseId}-website`}>Leave this field blank</label>
        <input
          id={`${baseId}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Parent Name */}
        <div className="sm:col-span-1">
          <label
            htmlFor={`${baseId}-parentName`}
            className="block text-sm font-semibold text-[var(--wonder-ink)]"
          >
            Parent / Guardian Name{" "}
            <span className="text-[var(--wonder-plum)]">*</span>
          </label>
          <input
            id={`${baseId}-parentName`}
            name="parentName"
            type="text"
            required
            autoComplete="name"
            maxLength={100}
            value={parentName}
            onFocus={handleFirstInteraction}
            onChange={(e) => {
              setParentName(e.target.value);
              if (fieldErrors.parentName) {
                setFieldErrors((prev) => ({ ...prev, parentName: undefined }));
              }
            }}
            aria-invalid={Boolean(fieldErrors.parentName)}
            aria-describedby={
              fieldErrors.parentName ? `${baseId}-parentName-err` : undefined
            }
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-xl border border-[var(--wonder-ink)]/20 bg-[var(--wonder-cream)]/40 px-4 py-3 text-base text-[var(--wonder-ink)] placeholder:text-[var(--wonder-muted)]/60 focus:border-[var(--wonder-plum)] focus:bg-white"
          />
          {fieldErrors.parentName && (
            <p
              id={`${baseId}-parentName-err`}
              role="alert"
              className="mt-1.5 text-sm font-medium text-[#9B1C31]"
            >
              {fieldErrors.parentName}
            </p>
          )}
        </div>

        {/* Phone / WhatsApp */}
        <div className="sm:col-span-1">
          <label
            htmlFor={`${baseId}-phone`}
            className="block text-sm font-semibold text-[var(--wonder-ink)]"
          >
            Phone or WhatsApp Number{" "}
            <span className="text-[var(--wonder-plum)]">*</span>
          </label>
          <input
            id={`${baseId}-phone`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            maxLength={24}
            value={phone}
            onFocus={handleFirstInteraction}
            onChange={(e) => {
              setPhone(e.target.value);
              if (fieldErrors.phone) {
                setFieldErrors((prev) => ({ ...prev, phone: undefined }));
              }
            }}
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={
              fieldErrors.phone ? `${baseId}-phone-err` : `${baseId}-phone-hint`
            }
            placeholder="+91 98765 43210"
            className="mt-1.5 w-full rounded-xl border border-[var(--wonder-ink)]/20 bg-[var(--wonder-cream)]/40 px-4 py-3 text-base text-[var(--wonder-ink)] placeholder:text-[var(--wonder-muted)]/60 focus:border-[var(--wonder-plum)] focus:bg-white"
          />
          <p id={`${baseId}-phone-hint`} className="mt-1 text-xs text-[var(--wonder-muted)]">
            10-digit Indian mobile or international number with country code.
          </p>
          {fieldErrors.phone && (
            <p
              id={`${baseId}-phone-err`}
              role="alert"
              className="mt-1 text-sm font-medium text-[#9B1C31]"
            >
              {fieldErrors.phone}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="sm:col-span-2">
          <label
            htmlFor={`${baseId}-email`}
            className="block text-sm font-semibold text-[var(--wonder-ink)]"
          >
            Email Address{" "}
            <span className="text-xs font-normal text-[var(--wonder-muted)]">
              (Optional — for acknowledgement copy)
            </span>
          </label>
          <input
            id={`${baseId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            value={email}
            onFocus={handleFirstInteraction}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email) {
                setFieldErrors((prev) => ({ ...prev, email: undefined }));
              }
            }}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? `${baseId}-email-err` : undefined}
            placeholder="parent@example.com"
            className="mt-1.5 w-full rounded-xl border border-[var(--wonder-ink)]/20 bg-[var(--wonder-cream)]/40 px-4 py-3 text-base text-[var(--wonder-ink)] placeholder:text-[var(--wonder-muted)]/60 focus:border-[var(--wonder-plum)] focus:bg-white"
          />
          {fieldErrors.email && (
            <p
              id={`${baseId}-email-err`}
              role="alert"
              className="mt-1.5 text-sm font-medium text-[#9B1C31]"
            >
              {fieldErrors.email}
            </p>
          )}
        </div>

        {/* Child Age Band */}
        <div>
          <label
            htmlFor={`${baseId}-childAgeBand`}
            className="block text-sm font-semibold text-[var(--wonder-ink)]"
          >
            Child&apos;s Age Band{" "}
            <span className="text-[var(--wonder-plum)]">*</span>
          </label>
          <select
            id={`${baseId}-childAgeBand`}
            name="childAgeBand"
            required
            value={childAgeBand}
            onChange={(e) => handleAgeChange(e.target.value)}
            aria-invalid={Boolean(fieldErrors.childAgeBand)}
            aria-describedby={
              fieldErrors.childAgeBand ? `${baseId}-age-err` : undefined
            }
            className="mt-1.5 w-full rounded-xl border border-[var(--wonder-ink)]/20 bg-[var(--wonder-cream)]/40 px-4 py-3 text-base text-[var(--wonder-ink)] focus:border-[var(--wonder-plum)] focus:bg-white"
          >
            {APPROVED_AGE_BANDS.map((band) => (
              <option key={band} value={band}>
                {band}
              </option>
            ))}
          </select>
          {fieldErrors.childAgeBand && (
            <p
              id={`${baseId}-age-err`}
              role="alert"
              className="mt-1.5 text-sm font-medium text-[#9B1C31]"
            >
              {fieldErrors.childAgeBand}
            </p>
          )}
        </div>

        {/* Programme */}
        <div>
          <label
            htmlFor={`${baseId}-programme`}
            className="block text-sm font-semibold text-[var(--wonder-ink)]"
          >
            Programme Interest{" "}
            <span className="text-[var(--wonder-plum)]">*</span>
          </label>
          <select
            id={`${baseId}-programme`}
            name="programme"
            required
            value={programme}
            onFocus={handleFirstInteraction}
            onChange={(e) => {
              setProgramme(e.target.value);
              if (fieldErrors.programme) {
                setFieldErrors((prev) => ({ ...prev, programme: undefined }));
              }
            }}
            aria-invalid={Boolean(fieldErrors.programme)}
            aria-describedby={
              fieldErrors.programme ? `${baseId}-prog-err` : undefined
            }
            className="mt-1.5 w-full rounded-xl border border-[var(--wonder-ink)]/20 bg-[var(--wonder-cream)]/40 px-4 py-3 text-base text-[var(--wonder-ink)] focus:border-[var(--wonder-plum)] focus:bg-white"
          >
            {APPROVED_PROGRAMMES.map((prog) => (
              <option key={prog} value={prog}>
                {prog}
              </option>
            ))}
          </select>
          {fieldErrors.programme && (
            <p
              id={`${baseId}-prog-err`}
              role="alert"
              className="mt-1.5 text-sm font-medium text-[#9B1C31]"
            >
              {fieldErrors.programme}
            </p>
          )}
        </div>

        {/* Preferred Play Time Session */}
        <div className="sm:col-span-2">
          <label
            htmlFor={`${baseId}-session`}
            className="block text-sm font-semibold text-[var(--wonder-ink)]"
          >
            Preferred Play Time Session (IST){" "}
            <span className="text-xs font-normal text-[var(--wonder-muted)]">
              (Optional — choose a preferred 2-hour play time session)
            </span>
          </label>
          <select
            id={`${baseId}-session`}
            name="preferredSession"
            value={preferredSession}
            onFocus={handleFirstInteraction}
            onChange={(e) => setPreferredSession(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[var(--wonder-ink)]/20 bg-[var(--wonder-cream)]/40 px-4 py-3 text-base text-[var(--wonder-ink)] focus:border-[var(--wonder-plum)] focus:bg-white"
          >
            <option value="">No preference yet / discuss with our team</option>
            {APPROVED_SESSION_OPTIONS.map((slot) => (
              <option key={slot} value={slot}>
                {slot} (IST)
              </option>
            ))}
          </select>
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label
            htmlFor={`${baseId}-message`}
            className="block text-sm font-semibold text-[var(--wonder-ink)]"
          >
            Questions or Visit Request{" "}
            <span className="text-xs font-normal text-[var(--wonder-muted)]">
              (Optional)
            </span>
          </label>
          <textarea
            id={`${baseId}-message`}
            name="message"
            rows={4}
            maxLength={1000}
            value={message}
            onFocus={handleFirstInteraction}
            onChange={(e) => {
              setMessage(e.target.value);
              if (fieldErrors.message) {
                setFieldErrors((prev) => ({ ...prev, message: undefined }));
              }
            }}
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={`${baseId}-msg-hint${fieldErrors.message ? ` ${baseId}-msg-err` : ""}`}
            placeholder="Let us know if you would like to arrange a studio visit or ask about timings and settling-in."
            className="mt-1.5 w-full rounded-xl border border-[var(--wonder-ink)]/20 bg-[var(--wonder-cream)]/40 px-4 py-3 text-base text-[var(--wonder-ink)] placeholder:text-[var(--wonder-muted)]/60 focus:border-[var(--wonder-plum)] focus:bg-white"
          />
          <p id={`${baseId}-msg-hint`} className="mt-1 text-xs text-[var(--wonder-muted)]">
            For your family&apos;s privacy, please do not enter your child&apos;s full name,
            date of birth, or medical details here. ({message.length}/1000)
          </p>
          {fieldErrors.message && (
            <p
              id={`${baseId}-msg-err`}
              role="alert"
              className="mt-1 text-sm font-medium text-[#9B1C31]"
            >
              {fieldErrors.message}
            </p>
          )}
        </div>
      </div>

      {/* Turnstile verification */}
      <div className="mt-5">
        <TurnstileField
          siteKey={turnstileSiteKey}
          devBypass={turnstileDevBypass}
          onTokenChange={handleTokenChange}
          resetSignal={resetSignal}
          error={fieldErrors.turnstileToken}
        />
      </div>

      {/* Privacy Notice & Consent */}
      <div className="mt-5 rounded-2xl border border-[var(--wonder-ink)]/10 bg-[var(--wonder-cream)]/70 p-4">
        <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--wonder-muted)]">
          <ShieldCheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--wonder-forest)]" />
          <p>
            <strong>Privacy notice:</strong> Your enquiry details are used solely by the
            WonderSprout admissions team to contact you regarding programme fit, timings
            or a studio visit. No child profiles are created. Read our{" "}
            <Link href="/privacy" className="font-semibold text-[var(--wonder-plum)] underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>

        <div className="mt-3 flex items-start gap-3">
          <input
            id={`${baseId}-consent`}
            name="consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              handleFirstInteraction();
              setConsent(e.target.checked);
              if (fieldErrors.consent) {
                setFieldErrors((prev) => ({ ...prev, consent: undefined }));
              }
            }}
            aria-invalid={Boolean(fieldErrors.consent)}
            aria-describedby={
              fieldErrors.consent ? `${baseId}-consent-err` : undefined
            }
            className="mt-1 h-5 w-5 shrink-0 rounded border-[var(--wonder-ink)]/30 accent-[var(--wonder-plum)] cursor-pointer"
          />
          <label
            htmlFor={`${baseId}-consent`}
            className="text-sm font-medium text-[var(--wonder-ink)] cursor-pointer"
          >
            I confirm I am a parent or guardian and consent to WonderSprout contacting me
            about this admissions enquiry.{" "}
            <span className="text-[var(--wonder-plum)]">*</span>
          </label>
        </div>
        {fieldErrors.consent && (
          <p
            id={`${baseId}-consent-err`}
            role="alert"
            className="mt-2 text-sm font-medium text-[#9B1C31]"
          >
            {fieldErrors.consent}
          </p>
        )}
      </div>

      <div className="mt-6">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={submitting}
          className="w-full sm:w-auto"
        >
          <span>{submitting ? "Sending your enquiry..." : ctaLabel}</span>
          {!submitting && <ArrowRightIcon className="h-4 w-4" />}
        </Button>
      </div>
    </form>
  );
}
