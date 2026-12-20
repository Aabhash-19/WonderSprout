import type { Metadata } from "next";
import Link from "next/link";
import { getSiteSettings } from "@/lib/content/repository";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How WonderSprout collects, protects and uses parent enquiry details with privacy-by-design safeguards.",
  alternates: { canonical: "/privacy" },
};

export default async function PrivacyPage() {
  const settings = await getSiteSettings();

  return (
    <article className="bg-[var(--wonder-cream)] py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-[var(--wonder-plum)]">
          Privacy Notice
        </h1>
        <p className="mt-3 text-sm text-[var(--wonder-muted)]">
          WonderSprout — Learning Studio for Toddlers ({settings.locationCity},{" "}
          {settings.locationState})
        </p>

        <div className="mt-8 space-y-6 rounded-3xl border border-[var(--wonder-ink)]/10 bg-white p-6 text-sm leading-relaxed text-[var(--wonder-ink)]/90 shadow-[var(--shadow-card)] sm:p-8 sm:text-base">
          <section>
            <h2 className="text-xl font-bold text-[var(--wonder-plum)]">
              1. Parent-Led Enquiry Data Only
            </h2>
            <p className="mt-2">
              This website is designed for parents and guardians exploring
              programmes at WonderSprout. When you submit an enquiry, we collect
              only your name, phone or WhatsApp number, optional email address,
              your child&apos;s general age band, programme interest, optional
              preferred Play Time Session and your message.
            </p>
            <p className="mt-2">
              We deliberately do <strong>not</strong> ask for or store child full
              names, exact dates of birth, child photographs, medical histories or
              developmental profiles through our public website.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[var(--wonder-plum)]">
              2. How We Use Information &amp; Who Receives It
            </h2>
            <p className="mt-2">
              Information submitted via our enquiry form is used solely by the
              WonderSprout team to respond to your request, share Play Time Session
              availability or coordinate a family visit.
            </p>
            <p className="mt-2">
              We do not sell family details, run targeted advertising directed at
              children, or create public child profiles.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[var(--wonder-plum)]">
              3. Retention &amp; Security
            </h2>
            <p className="mt-2">
              Enquiry records are retained only as long as needed to support your
              family&apos;s admissions conversation and are reviewed periodically.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[var(--wonder-plum)]">
              4. Your Requests
            </h2>
            <p className="mt-2">
              Parents and guardians may request access, correction, or removal of
              submitted enquiry details at any time by connecting with our studio
              team.
            </p>
            <p className="mt-3">
              <Link
                href="/#enquire"
                className="font-semibold text-[var(--wonder-forest)] underline"
              >
                Reach out via our Enquire Now form
              </Link>{" "}
              for any enquiry or privacy-related request.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
