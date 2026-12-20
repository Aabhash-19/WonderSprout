import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Website terms of use and informational notices for WonderSprout — Learning Studio for Toddlers.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <article className="bg-[var(--wonder-cream)] py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-[var(--wonder-plum)]">
          Terms of Use
        </h1>

        <div className="mt-8 space-y-6 rounded-3xl border border-[var(--wonder-ink)]/10 bg-white p-6 text-sm leading-relaxed text-[var(--wonder-ink)]/90 shadow-[var(--shadow-card)] sm:p-8 sm:text-base">
          <section>
            <h2 className="text-xl font-bold text-[var(--wonder-plum)]">
              1. Informational Purpose
            </h2>
            <p className="mt-2">
              Content on this website introduces WonderSprout&apos;s educational
              philosophy, planned learning spaces and age-band programmes for
              families. Submitting an enquiry expresses interest in learning more
              or arranging a visit; it does not constitute a confirmed admission or
              reserved batch seat.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[var(--wonder-plum)]">
              2. Learning Spaces &amp; Play Time Sessions
            </h2>
            <p className="mt-2">
              Space photography, room previews and Play Time Session details
              showcase the studio environment and daily routine for families
              visiting WonderSprout. Current batch availability and timings are
              shared directly with families upon enquiry.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[var(--wonder-plum)]">
              3. Acceptable Use &amp; Intellectual Property
            </h2>
            <p className="mt-2">
              WonderSprout brand marks, copy and visual materials may not be copied
              or redistributed for commercial use without written studio permission.
              Questions may be submitted via{" "}
              <Link href="/#enquire" className="font-semibold text-[var(--wonder-forest)] underline">
                our Enquire Now form
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
