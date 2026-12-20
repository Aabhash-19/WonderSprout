import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, SproutAccentIcon } from "@/components/icons/WonderIcons";
import { SessionSelector } from "@/components/sections/SessionSelector";
import { LinkButton } from "@/components/ui/Button";
import { VisualisationImage } from "@/components/ui/VisualisationImage";
import {
  getProgrammes,
  getSessionSlots,
  getSiteSettings,
} from "@/lib/content/repository";

export const metadata: Metadata = {
  title: "Programmes (18 Months to 6 Years) & Play Time Sessions",
  description:
    "Explore WonderSprout's five age-band programmes — Toddlers, Play Group, Pre-Nursery, Nursery and Kindergarten — plus our two-hour Play Time Sessions in Jamnagar.",
  alternates: { canonical: "/programmes" },
};

export default async function ProgrammesPage() {
  const [settings, programmes, sessionSlots] = await Promise.all([
    getSiteSettings(),
    getProgrammes(),
    getSessionSlots(),
  ]);

  return (
    <div className="bg-[var(--wonder-cream)]">
      {/* Header */}
      <section className="mx-auto max-w-[var(--container-max)] px-4 pt-10 pb-12 sm:px-6 lg:px-8 lg:pt-14">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-[var(--wonder-sage)] px-3.5 py-1 text-xs font-semibold text-[var(--wonder-forest)]">
            <SproutAccentIcon className="h-4 w-4" />
            <span>Age-Band Programmes • {settings.ageRangeLabel}</span>
          </div>
          <h1 className="mt-4 text-4xl font-bold text-[var(--wonder-plum)] sm:text-5xl">
            Five Thoughtful Stages from First Steps to Kindergarten
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--wonder-ink)]/90 sm:text-lg">
            Every age band balances unhurried sensory discovery, movement,
            language and numeracy growth, and warm social belonging. Select any
            programme below to explore what a session feels like.
          </p>
        </div>

        <div className="mt-6 rounded-2xl border border-[var(--wonder-sunshine)]/50 bg-[var(--wonder-sunshine-soft)] px-4 py-3 text-sm text-[var(--wonder-ink)]">
          {settings.admissionsStatusNote}
        </div>
      </section>

      {/* Five Programme Cards */}
      <section className="mx-auto max-w-[var(--container-max)] px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {programmes.map((programme) => (
            <article
              key={programme.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-[var(--wonder-ink)]/10 bg-white shadow-[var(--shadow-card)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]"
            >
              <div className="p-3 pb-0">
                <VisualisationImage
                  src={programme.imageUrl}
                  alt={programme.imageAlt}
                  showBadge={false}
                  aspectClassName="aspect-[16/10] rounded-2xl"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="inline-block rounded-full bg-[var(--wonder-plum-soft)] px-3 py-1 text-xs font-bold text-[var(--wonder-plum)]">
                    {programme.ageLabel}
                  </span>
                  <h2 className="mt-3 text-2xl font-bold text-[var(--wonder-plum)]">
                    <Link
                      href={`/programmes/${programme.slug}`}
                      className="hover:underline"
                    >
                      {programme.name}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--wonder-ink)]/90">
                    {programme.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {programme.featuredPillars.map((pillar) => (
                      <span
                        key={pillar}
                        className="rounded-full bg-[var(--wonder-cream)] px-2.5 py-1 text-xs font-semibold text-[var(--wonder-forest)]"
                      >
                        {pillar}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--wonder-ink)]/8 pt-4">
                  <Link
                    href={`/programmes/${programme.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--wonder-plum)] hover:underline"
                  >
                    <span>Explore {programme.name}</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/?programme=${encodeURIComponent(programme.name)}#enquire`}
                    className="text-xs font-semibold text-[var(--wonder-forest)] hover:underline"
                  >
                    {settings.primaryCtaLabel}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CMS-Driven Session Selector */}
      <section className="bg-[var(--wonder-oat)] py-16 sm:py-20">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
          <SessionSelector slots={sessionSlots} />

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl border border-[var(--wonder-ink)]/10 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-xl">
              <h3 className="text-2xl font-bold text-[var(--wonder-plum)]">
                Not sure which age band or Play Time Session fits best?
              </h3>
              <p className="mt-1.5 text-sm text-[var(--wonder-muted)] sm:text-base">
                Share your child&apos;s age band in our quick enquiry form and our
                educators will guide you through active batches and settling-in.
              </p>
            </div>
            <LinkButton href="/?programme=Not%20sure#enquire" variant="primary" size="lg">
              <span>{settings.primaryCtaLabel}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </LinkButton>
          </div>
        </div>
      </section>
    </div>
  );
}
