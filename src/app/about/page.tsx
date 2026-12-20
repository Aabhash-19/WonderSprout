import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRightIcon,
  CheckIcon,
  MapPinIcon,
  SproutAccentIcon,
} from "@/components/icons/WonderIcons";
import { LinkButton } from "@/components/ui/Button";
import { VisualisationImage } from "@/components/ui/VisualisationImage";
import { getAboutContent, getSiteSettings } from "@/lib/content/repository";

export const metadata: Metadata = {
  title: "About WonderSprout — Leadership, Vision & Values",
  description:
    "Meet WonderSprout's founders Ruma Mazumdar and Prashant Nerkar, and explore our vision, mission themes and Montessori & Nordic-inspired early learning studio in Jamnagar.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const [settings, about] = await Promise.all([
    getSiteSettings(),
    Promise.resolve(getAboutContent()),
  ]);

  return (
    <div className="bg-[var(--wonder-cream)]">
      {/* Intro Hero */}
      <section className="mx-auto max-w-[var(--container-max)] px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[var(--wonder-sage)] px-3.5 py-1 text-xs font-semibold text-[var(--wonder-forest)]">
              <SproutAccentIcon className="h-4 w-4" />
              <span>About WonderSprout</span>
            </div>
            <h1 className="mt-4 text-4xl font-bold text-[var(--wonder-plum)] sm:text-5xl">
              An Unhurried Studio Built Around Childhood Curiosity
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--wonder-ink)]/90 sm:text-lg">
              WonderSprout — Learning Studio for Toddlers is created in Jamnagar for
              children aged {settings.ageRangeLabel}. Inspired by Finnish and Nordic
              early childhood culture and guided by Montessori-based principles, we
              view every child as capable, curious and deserving of warmth and time.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <LinkButton href="/#enquire" variant="primary" size="md">
                <span>{settings.primaryCtaLabel}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </LinkButton>
              <LinkButton href="/learning-approach" variant="outline" size="md">
                <span>Our Learning Approach</span>
              </LinkButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-[var(--wonder-ink)]/10 bg-white p-3.5 shadow-[var(--shadow-soft)]">
              <VisualisationImage
                src="/images/spaces/front-elevation.webp"
                mobileSrc="/images/spaces/front-elevation-mobile.webp"
                alt="WonderSprout learning studio exterior facade in Jamnagar"
                showBadge={false}
                aspectClassName="aspect-[16/10] rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Leadership Team */}
      <section id="leadership" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--wonder-forest)]">
              Our Leadership Team
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[var(--wonder-plum)] sm:text-4xl">
              Founded by Educators &amp; Leaders Committed to Joyful Childhood
            </h2>
          </div>

          <div className="mt-10 space-y-8">
            {about.leadershipTeam.map((leader) => (
              <article
                key={leader.id}
                className="grid items-center gap-7 rounded-3xl border border-[var(--wonder-ink)]/10 bg-[var(--wonder-cream)]/60 p-6 shadow-[var(--shadow-card)] sm:p-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <div className="relative mx-auto aspect-square max-w-xs overflow-hidden rounded-3xl border-2 border-[var(--wonder-leaf)]/45 bg-white shadow-sm">
                    <Image
                      src={leader.imageUrl}
                      alt={leader.imageAlt}
                      fill
                      unoptimized
                      sizes="(max-width: 1024px) 320px, 340px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <span className="inline-flex items-center rounded-full bg-[var(--wonder-forest)] px-4 py-1.5 text-xs font-bold text-white sm:text-sm">
                    {leader.role}
                  </span>
                  <h3 className="mt-3 text-3xl font-bold text-[var(--wonder-plum)]">
                    {leader.name}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--wonder-ink)]/90 sm:text-base">
                    {leader.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Shared Vision Banner */}
          <div className="mt-8 rounded-3xl border border-[var(--wonder-plum)]/20 bg-[var(--wonder-plum-soft)]/70 p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--wonder-forest)]">
              Our Shared Vision
            </p>
            <p className="mt-2 font-[family-name:var(--font-fraunces)] text-xl font-bold text-[var(--wonder-plum)] sm:text-2xl">
              &ldquo;{about.sharedVision}&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Vision Quote */}
      <section className="bg-[var(--wonder-plum)] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--wonder-sunshine)]">
            Studio Vision
          </p>
          <blockquote className="mt-4 font-[family-name:var(--font-fraunces)] text-2xl leading-snug font-semibold text-white sm:text-3xl">
            &ldquo;{about.vision}&rdquo;
          </blockquote>
        </div>
      </section>

      {/* Four Mission Themes */}
      <section className="mx-auto max-w-[var(--container-max)] px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--wonder-forest)]">
            Our Mission
          </p>
          <h2 className="mt-2 text-3xl font-bold text-[var(--wonder-plum)] sm:text-4xl">
            Four Themes Guiding Everyday Studio Practice
          </h2>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {about.missionThemes.map((theme) => (
            <div
              key={theme.id}
              className="rounded-3xl border border-[var(--wonder-ink)]/10 bg-white p-6 shadow-[var(--shadow-card)]"
            >
              <h3 className="text-xl font-bold text-[var(--wonder-plum)]">
                {theme.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--wonder-ink)]/90 sm:text-base">
                {theme.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Montessori vs Traditional Perspective */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--wonder-forest)]">
              Educational Perspective
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[var(--wonder-plum)] sm:text-4xl">
              Traditional Classrooms vs. Montessori-Based Studio Learning
            </h2>
            <p className="mt-3 text-base text-[var(--wonder-muted)]">
              Every family looks for the right environment for their child. Here is
              how our child-led, Montessori-based studio differs from conventional
              preschool instruction.
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl border border-[var(--wonder-ink)]/12 bg-[var(--wonder-cream)]/40">
            <div
              className="overflow-x-auto"
              tabIndex={0}
              role="region"
              aria-label="Comparison between traditional schools and Montessori-based WonderSprout studio learning"
            >
              <table className="w-full min-w-[600px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[var(--wonder-ink)]/12 bg-[var(--wonder-oat)]">
                    <th className="px-5 py-4 text-sm font-bold text-[var(--wonder-plum)]">
                      Aspect
                    </th>
                    <th className="px-5 py-4 text-sm font-bold text-[var(--wonder-ink)]">
                      Traditional School Model
                    </th>
                    <th className="px-5 py-4 text-sm font-bold text-[var(--wonder-forest)]">
                      Montessori-Based WonderSprout Approach
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--wonder-ink)]/10 text-sm sm:text-[0.95rem]">
                  {about.comparisonRows.map((row) => (
                    <tr key={row.aspect} className="bg-white/90">
                      <th
                        scope="row"
                        className="px-5 py-4 font-bold text-[var(--wonder-plum)]"
                      >
                        {row.aspect}
                      </th>
                      <td className="px-5 py-4 text-[var(--wonder-muted)]">
                        {row.traditional}
                      </td>
                      <td className="bg-[var(--wonder-sage)]/45 px-5 py-4 font-medium text-[var(--wonder-ink)]">
                        {row.montessori}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Values & Visit Location Card */}
      <section className="bg-[var(--wonder-oat)] py-16 sm:py-20">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-bold text-[var(--wonder-plum)]">
                Our Studio Values
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {about.values.map((val) => (
                  <div
                    key={val.title}
                    className="rounded-2xl border border-[var(--wonder-ink)]/10 bg-white p-5"
                  >
                    <div className="flex items-center gap-2 text-[var(--wonder-forest)]">
                      <CheckIcon className="h-4 w-4 shrink-0" />
                      <h3 className="text-lg font-bold text-[var(--wonder-plum)]">
                        {val.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-sm text-[var(--wonder-muted)]">
                      {val.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[var(--wonder-ink)]/12 bg-white p-6 shadow-[var(--shadow-card)] sm:p-7">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--wonder-forest)]">
                  Visit Our Studio
                </p>
                <h2 className="mt-2 text-2xl font-bold text-[var(--wonder-plum)]">
                  Find WonderSprout in Jamnagar
                </h2>
                <div className="mt-4 flex items-start gap-3">
                  <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--wonder-plum)]" />
                  <div>
                    {settings.mapsUrl ? (
                      <a
                        href={settings.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm leading-relaxed font-medium text-[var(--wonder-ink)] underline decoration-[var(--wonder-forest)]/45 underline-offset-4 hover:text-[var(--wonder-forest)] sm:text-base"
                      >
                        <span>{settings.addressDraft}</span>
                        <span className="sr-only"> (opens in Google Maps)</span>
                      </a>
                    ) : (
                      <p className="text-sm leading-relaxed text-[var(--wonder-ink)]">
                        {settings.addressDraft}
                      </p>
                    )}
                  </div>
                </div>
                <p className="mt-4 text-sm text-[var(--wonder-muted)]">
                  We welcome families to visit the studio, meet our leadership team
                  and explore which Play Time Session fits best.
                </p>
                <div className="mt-6">
                  <LinkButton href="/#enquire" variant="primary" size="md">
                    <span>{settings.primaryCtaLabel}</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </LinkButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
