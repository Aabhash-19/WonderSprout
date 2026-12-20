import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description:
    "WonderSprout's commitment to WCAG 2.2 AA web accessibility for parents and caregivers.",
  alternates: { canonical: "/accessibility" },
};

export default function AccessibilityPage() {
  return (
    <article className="bg-[var(--wonder-cream)] py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-[var(--wonder-plum)]">
          Accessibility Statement
        </h1>

        <div className="mt-8 space-y-6 rounded-3xl border border-[var(--wonder-ink)]/10 bg-white p-6 text-sm leading-relaxed text-[var(--wonder-ink)]/90 shadow-[var(--shadow-card)] sm:p-8 sm:text-base">
          <section>
            <h2 className="text-xl font-bold text-[var(--wonder-plum)]">
              Our Commitment
            </h2>
            <p className="mt-2">
              WonderSprout aims to make our website welcoming, legible and easy to
              use for all parents and caregivers, using the Web Content
              Accessibility Guidelines (WCAG) 2.2 Level AA as our design and
              testing target.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[var(--wonder-plum)]">
              Implemented Accessibility Practices
            </h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>
                Keyboard-operable navigation drawer, FAQ accordions, session tabs,
                space lightbox and enquiry controls.
              </li>
              <li>
                Visible focus indicators, skip-to-content navigation and logical
                heading structure across every route.
              </li>
              <li>
                Accessible colour contrast and status labels that never rely on
                colour alone.
              </li>
              <li>
                Contextual alternative text on meaningful studio imagery and
                support for reduced-motion user preferences.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[var(--wonder-plum)]">
              Feedback &amp; Support
            </h2>
            <p className="mt-2">
              If you encounter any difficulty navigating a page or submitting an
              enquiry, please let us know through{" "}
              <Link href="/#enquire" className="font-semibold text-[var(--wonder-forest)] underline">
                our Enquire Now form
              </Link>{" "}
              so we can assist you directly and improve the experience.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
