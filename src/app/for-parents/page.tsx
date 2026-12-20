import type { Metadata } from "next";
import { ArrowRightIcon, CalendarIcon, ClockIcon, SproutAccentIcon } from "@/components/icons/WonderIcons";
import { LinkButton } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import {
  getActiveEvents,
  getFaqs,
  getHomePageContent,
  getSiteSettings,
} from "@/lib/content/repository";

export const metadata: Metadata = {
  title: "For Parents — Partnership, Workshops & FAQs",
  description:
    "How WonderSprout partners with parents through workshops, home-school synergy, settling-in conversations and answers to common parent questions.",
  alternates: { canonical: "/for-parents" },
};

export default async function ForParentsPage() {
  const [settings, home, events, faqs] = await Promise.all([
    getSiteSettings(),
    getHomePageContent(),
    getActiveEvents(),
    getFaqs(),
  ]);

  return (
    <div className="bg-[var(--wonder-cream)]">
      {/* Intro */}
      <section className="mx-auto max-w-[var(--container-max)] px-4 pt-10 pb-12 sm:px-6 lg:px-8 lg:pt-14">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-[var(--wonder-sage)] px-3.5 py-1 text-xs font-semibold text-[var(--wonder-forest)]">
            <SproutAccentIcon className="h-4 w-4" />
            <span>For Parents &amp; Families</span>
          </div>
          <h1 className="mt-4 text-4xl font-bold text-[var(--wonder-plum)] sm:text-5xl">
            Home-School Synergy Built on Trust and Open Dialogue
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--wonder-ink)]/90 sm:text-lg">
            {home.parentPartnershipSummary}
          </p>
        </div>
      </section>

      {/* Parent Workshops & Events */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--wonder-forest)]">
                Parent Sessions &amp; Visits
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[var(--wonder-plum)]">
                Workshops &amp; Studio Connection
              </h2>
            </div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[var(--wonder-sunshine-soft)] px-3.5 py-1.5 text-xs font-semibold text-[#5C3D00]">
              <ClockIcon className="h-4 w-4" />
              <span>Every 2nd &amp; 4th Saturday</span>
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {events.map((evt) => (
              <article
                key={evt.id}
                className="flex flex-col justify-between rounded-3xl border border-[var(--wonder-ink)]/10 bg-[var(--wonder-cream)]/60 p-6 shadow-[var(--shadow-card)] sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--wonder-plum-soft)] px-3 py-1 text-xs font-bold text-[var(--wonder-plum)]">
                      {evt.eventType}
                    </span>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[var(--wonder-forest)] ring-1 ring-[var(--wonder-ink)]/10">
                      Open for enquiry
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-bold text-[var(--wonder-plum)]">
                    {evt.title}
                  </h3>
                  <p className="mt-2 flex items-center gap-2 text-xs font-semibold text-[var(--wonder-forest)] sm:text-sm">
                    <CalendarIcon className="h-4 w-4 shrink-0" />
                    <span>{evt.cadenceLabel}</span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--wonder-ink)]/90">
                    {evt.summary}
                  </p>
                  <p className="mt-2 text-xs text-[var(--wonder-muted)]">
                    <strong>Intended for:</strong> {evt.audience}
                  </p>
                </div>

                <div className="mt-6 border-t border-[var(--wonder-ink)]/10 pt-4">
                  <LinkButton href="/#enquire" variant="outline" size="sm">
                    <span>{evt.registrationLabel}</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </LinkButton>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Practical Home-School Ideas & Settling-In CTA */}
      <section className="bg-[var(--wonder-oat)] py-14 sm:py-16">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-bold text-[var(--wonder-plum)]">
                Everyday Continuity Between Home and Studio
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--wonder-ink)]/90">
                Simple habits — child-height hooks for shoes and bags, unhurried
                reading moments, open-ended wooden or household play materials, and
                calm listening — help young children feel confident across both worlds.
                During parent workshops and private check-ins, our team shares
                practical, age-appropriate ideas grounded in everyday care rather than
                clinical prescriptions.
              </p>
            </div>
            <div className="rounded-3xl border border-[var(--wonder-ink)]/10 bg-white p-6 shadow-[var(--shadow-card)] lg:col-span-5">
              <h3 className="text-xl font-bold text-[var(--wonder-plum)]">
                Questions About Settling In?
              </h3>
              <p className="mt-2 text-sm text-[var(--wonder-muted)]">
                If your child is joining a group setting for the first time, tell us
                how we can support their gentle transition.
              </p>
              <div className="mt-5">
                <LinkButton href="/#enquire" variant="primary" size="md">
                  <span>{settings.primaryCtaLabel}</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </LinkButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="mx-auto max-w-[var(--container-max)] px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--wonder-forest)]">
            Parent FAQ
          </p>
          <h2 className="mt-2 text-3xl font-bold text-[var(--wonder-plum)] sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-[var(--wonder-muted)]">
            Helpful answers to common questions from families visiting WonderSprout.
          </p>

          <div className="mt-8">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>
    </div>
  );
}
