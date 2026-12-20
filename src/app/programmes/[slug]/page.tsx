import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProgrammeViewTracker } from "@/components/analytics/ProgrammeViewTracker";
import { ArrowRightIcon, CheckIcon, ClockIcon } from "@/components/icons/WonderIcons";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LinkButton } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { VisualisationImage } from "@/components/ui/VisualisationImage";
import {
  getProgrammeBySlug,
  getProgrammes,
  getSiteSettings,
} from "@/lib/content/repository";

export async function generateStaticParams() {
  const programmes = await getProgrammes();
  return programmes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const programme = await getProgrammeBySlug(slug);
  if (!programme) {
    return { title: "Programme Not Found" };
  }

  return {
    title: programme.seo.title,
    description: programme.seo.description,
    alternates: { canonical: `/programmes/${programme.slug}` },
  };
}

export default async function ProgrammeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [programme, allProgrammes, settings] = await Promise.all([
    getProgrammeBySlug(slug),
    getProgrammes(),
    getSiteSettings(),
  ]);

  if (!programme) {
    notFound();
  }

  const related = allProgrammes.filter((p) => p.slug !== programme.slug).slice(0, 3);
  const ageParamMap: Record<string, string> = {
    toddlers: "18 months - 2 years",
    "play-group": "2 - 3 years",
    "pre-nursery": "3 - 4 years",
    nursery: "4 - 5 years",
    kindergarten: "5 - 6 years",
  };
  const prefilledAge = ageParamMap[programme.slug] || "18 months - 2 years";

  return (
    <div className="bg-[var(--wonder-cream)]">
      <ProgrammeViewTracker
        programme={programme.name}
        ageBand={programme.ageLabel}
      />

      <section className="mx-auto max-w-[var(--container-max)] px-4 pt-8 pb-14 sm:px-6 lg:px-8 lg:pt-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Programmes", href: "/programmes" },
            { label: programme.name },
          ]}
        />

        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-[var(--wonder-sunshine-soft)] px-3.5 py-1 text-xs font-bold text-[#5C3D00] sm:text-sm">
              Age Band: {programme.ageLabel}
            </span>
            <h1 className="mt-4 text-4xl font-bold text-[var(--wonder-plum)] sm:text-5xl">
              {programme.name}
            </h1>
            <p className="mt-4 text-lg font-medium leading-relaxed text-[var(--wonder-ink)]">
              {programme.shortPromise}
            </p>
            <p className="mt-3 text-base leading-relaxed text-[var(--wonder-muted)]">
              {programme.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <LinkButton
                href={`/?programme=${encodeURIComponent(programme.name)}&age=${encodeURIComponent(prefilledAge)}#enquire`}
                variant="primary"
                size="lg"
              >
                <span>{settings.primaryCtaLabel} for {programme.name}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </LinkButton>
              <LinkButton href={`/spaces#${programme.spaceSlug}`} variant="outline" size="lg">
                <span>See Studio Space</span>
              </LinkButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-[var(--wonder-ink)]/10 bg-white p-3.5 shadow-[var(--shadow-soft)]">
              <VisualisationImage
                src={programme.imageUrl}
                mobileSrc={programme.mobileImageUrl}
                alt={programme.imageAlt}
                showBadge={false}
                aspectClassName="aspect-[16/10] rounded-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* What a typical session may include + Skills supported */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-[var(--wonder-ink)]/10 bg-[var(--wonder-cream)]/65 p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-[var(--wonder-plum)]">
                What a Typical Session May Include
              </h2>
              <p className="mt-2 text-xs font-medium text-[var(--wonder-muted)]">
                {programme.confirmationNote}
              </p>
              <ul className="mt-5 space-y-3">
                {programme.typicalSessionExperiences.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--wonder-leaf-soft)] text-[var(--wonder-forest)]">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-[var(--wonder-ink)]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[var(--wonder-ink)]/10 bg-[var(--wonder-sage)]/55 p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-[var(--wonder-plum)]">
                Growing Capacities &amp; Focus Areas
              </h2>
              <ul className="mt-5 space-y-3">
                {programme.skillsSupported.map((skill) => (
                  <li key={skill} className="flex items-start gap-3 text-sm sm:text-base">
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--wonder-plum)]"
                      aria-hidden="true"
                    />
                    <span className="text-[var(--wonder-ink)]">{skill}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-[var(--wonder-ink)]/10 pt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--wonder-forest)]">
                  Core Pillars &amp; Curriculum Focus
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {programme.featuredPillars.map((pillar) => (
                    <Link
                      key={pillar}
                      href={`/learning-approach#${pillar.toLowerCase()}`}
                      className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[var(--wonder-plum)] ring-1 ring-[var(--wonder-ink)]/10 hover:bg-[var(--wonder-plum-soft)]"
                    >
                      {pillar}
                    </Link>
                  ))}
                </div>
                <ul className="mt-3 space-y-1 text-xs text-[var(--wonder-muted)] sm:text-sm">
                  {programme.curriculumFocus.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Practical Notes & Session Windows */}
          <div className="mt-8 rounded-3xl border border-[var(--wonder-ink)]/10 bg-[var(--wonder-oat)]/60 p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--wonder-forest)]">
                  <ClockIcon className="h-4 w-4" />
                  <span>Practical Timing &amp; Settling-In</span>
                </div>
                <h2 className="mt-2 text-2xl font-bold text-[var(--wonder-plum)]">
                  Play Time Sessions &amp; Practical Guidance
                </h2>
                <p className="mt-2 text-sm text-[var(--wonder-ink)]/90">
                  Play Time Sessions often chosen for{" "}
                  <strong>{programme.name}</strong>:{" "}
                  {programme.suggestedSessionLabels.join(" • ")} (IST).
                </p>
                <ul className="mt-3 space-y-1 text-xs text-[var(--wonder-muted)] sm:text-sm">
                  {programme.practicalNotes.map((note) => (
                    <li key={note}>• {note}</li>
                  ))}
                </ul>
              </div>

              <div className="shrink-0">
                <LinkButton
                  href={`/?programme=${encodeURIComponent(programme.name)}&age=${encodeURIComponent(prefilledAge)}#enquire`}
                  variant="primary"
                  size="lg"
                >
                  <span>{settings.primaryCtaLabel}</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </LinkButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programme FAQs */}
      <section className="mx-auto max-w-[var(--container-max)] px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold text-[var(--wonder-plum)]">
            {programme.name} — Questions Parents Often Ask
          </h2>
          <div className="mt-6">
            <FaqAccordion items={programme.faqs} />
          </div>
        </div>

        {/* Related Programmes */}
        <div className="mt-14 border-t border-[var(--wonder-ink)]/10 pt-10">
          <h2 className="text-2xl font-bold text-[var(--wonder-plum)]">
            Explore Other Age Bands
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {related.map((other) => (
              <Link
                key={other.id}
                href={`/programmes/${other.slug}`}
                className="group rounded-2xl border border-[var(--wonder-ink)]/10 bg-white p-5 transition-all hover:border-[var(--wonder-plum)]/40"
              >
                <span className="text-xs font-bold text-[var(--wonder-forest)]">
                  {other.ageLabel}
                </span>
                <h3 className="mt-1 text-xl font-bold text-[var(--wonder-plum)] group-hover:underline">
                  {other.name}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--wonder-muted)]">
                  {other.shortPromise}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
