import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  MapPinIcon,
  SproutAccentIcon,
} from "@/components/icons/WonderIcons";
import { LearningPillarsGrid } from "@/components/sections/LearningPillarsGrid";
import { LinkButton } from "@/components/ui/Button";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { VisualisationImage } from "@/components/ui/VisualisationImage";
import {
  getFacilitySpaces,
  getHomePageContent,
  getLearningPillars,
  getProgrammes,
  getSiteSettings,
  getUpdates,
  getVerifiedTestimonials,
} from "@/lib/content/repository";
import { getTurnstileClientConfig } from "@/lib/forms/turnstile-props";
import { APPROVED_AGE_BANDS, APPROVED_PROGRAMMES } from "@/lib/validation/enquiry";

export const metadata: Metadata = {
  title: "WonderSprout — Learning Studio for Toddlers | Jamnagar, Gujarat",
  description:
    "A joyful beginning for curious little minds. Finnish & Nordic inspired, Montessori-based early learning in Jamnagar for children aged 18 months to 6 years.",
  alternates: { canonical: "/" },
};

const whyAccentClasses = {
  sunshine: "bg-[var(--wonder-sunshine-soft)] border-[var(--wonder-sunshine)]/45",
  leaf: "bg-[var(--wonder-leaf-soft)] border-[var(--wonder-leaf)]/30",
  plum: "bg-[var(--wonder-plum-soft)] border-[var(--wonder-plum)]/25",
  sky: "bg-[var(--wonder-sky-soft)] border-[var(--wonder-sky-ink)]/25",
  forest: "bg-[var(--wonder-sage)] border-[var(--wonder-forest)]/25",
};

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ programme?: string; age?: string; session?: string }>;
}) {
  await connection();
  const [
    settings,
    home,
    pillars,
    programmes,
    spaces,
    updates,
    testimonials,
    params,
  ] = await Promise.all([
    getSiteSettings(),
    getHomePageContent(),
    getLearningPillars(),
    getProgrammes(),
    getFacilitySpaces(),
    getUpdates(),
    getVerifiedTestimonials(),
    searchParams,
  ]);

  const turnstileConfig = getTurnstileClientConfig();
  const previewSpaces = spaces.filter((s) =>
    ["covered-porch", "sensory-room", "activity-room-1", "pretend-play"].includes(
      s.slug
    )
  );

  const defaultProgramme = APPROVED_PROGRAMMES.includes(
    params.programme as (typeof APPROVED_PROGRAMMES)[number]
  )
    ? (params.programme as (typeof APPROVED_PROGRAMMES)[number])
    : "Toddlers";

  const defaultAgeBand = APPROVED_AGE_BANDS.includes(
    params.age as (typeof APPROVED_AGE_BANDS)[number]
  )
    ? (params.age as (typeof APPROVED_AGE_BANDS)[number])
    : "18 months - 2 years";

  const defaultSession = params.session || "";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Preschool",
    name: `${settings.brandName} — ${settings.studioDescriptor}`,
    description: home.heroSupportingLine,
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    areaServed: {
      "@type": "City",
      name: settings.locationCity,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.addressDraft,
      addressLocality: settings.locationCity,
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 22.479684076593262,
      longitude: 70.05092527643987,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 01. HERO SECTION */}
      <section className="relative overflow-hidden bg-[var(--wonder-cream)] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--wonder-forest)]/25 bg-[var(--wonder-sage)] px-3.5 py-1.5 text-xs font-semibold text-[var(--wonder-forest)] sm:text-sm">
                <SproutAccentIcon className="h-4 w-4 shrink-0" />
                <span>{home.heroBadge}</span>
              </div>

              <h1 className="mt-5 text-[2rem] font-extrabold tracking-tight text-[var(--wonder-plum)] sm:text-5xl lg:text-[3.4rem]">
                {home.heroHeadline}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--wonder-ink)]/90 sm:text-lg">
                {home.heroSupportingLine}
              </p>

              <p className="mt-3 text-sm font-semibold text-[var(--wonder-forest)]">
                {settings.tagline} — &ldquo;{settings.secondaryTagline}&rdquo;
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <LinkButton href="#enquire" variant="primary" size="lg">
                  <span>{settings.primaryCtaLabel}</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </LinkButton>
                <LinkButton href="/programmes" variant="outline" size="lg">
                  <span>{settings.secondaryCtaLabel}</span>
                </LinkButton>
              </div>
            </div>

            {/* Art-Directed Archway Visual Column */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-5 -right-5 h-28 w-28 rounded-full bg-[var(--wonder-sunshine-soft)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-5 -left-5 h-24 w-24 rounded-full bg-[var(--wonder-leaf-soft)]"
                />

                <div className="relative rounded-t-[2.25rem] rounded-b-3xl border border-[var(--wonder-ink)]/10 bg-white p-3 shadow-[var(--shadow-soft)] sm:p-4">
                  <VisualisationImage
                    src={home.heroImageUrl}
                    mobileSrc={home.heroMobileImageUrl}
                    alt={home.heroImageAlt}
                    showBadge={false}
                    aspectClassName="aspect-[5/4] md:aspect-[16/11] rounded-2xl"
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02. TRUST STRIP */}
      <section
        aria-label="Key studio facts"
        className="border-y border-[var(--wonder-ink)]/10 bg-white"
      >
        <div className="mx-auto max-w-[var(--container-max)] px-4 py-6 sm:px-6 lg:px-8">
          <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {home.trustItems.map((item) => (
              <div key={item.label} className="space-y-1">
                <dt className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[var(--wonder-plum)]">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--wonder-leaf-soft)] text-[var(--wonder-forest)]"
                  >
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span>{item.label}</span>
                </dt>
                <dd className="pl-8 text-sm font-medium text-[var(--wonder-ink)]/90">
                  {item.label === "Location" && settings.mapsUrl ? (
                    <a
                      href={settings.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--wonder-ink)] underline decoration-[var(--wonder-forest)]/45 underline-offset-4 hover:text-[var(--wonder-forest)]"
                    >
                      {item.detail}
                    </a>
                  ) : (
                    item.detail
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 03. THE WONDERSPROUT WAY */}
      <section className="bg-[var(--wonder-cream)] py-16 sm:py-20">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[var(--wonder-ink)]/10 bg-white p-3 shadow-[var(--shadow-card)]">
                <VisualisationImage
                  src="/images/spaces/sensory-room-render-01.webp"
                  mobileSrc="/images/spaces/sensory-room-render-01-mobile.webp"
                  alt="Sensory Exploration Room at WonderSprout with tactile wall panels and low wooden tables"
                  showBadge={false}
                  aspectClassName="aspect-[16/10] rounded-2xl"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--wonder-forest)]">
                The WonderSprout Way
              </p>
              <h2 className="mt-2.5 text-3xl font-bold text-[var(--wonder-plum)] sm:text-4xl">
                {home.wayTitle}
              </h2>
              <p className="mt-4 text-lg font-medium leading-relaxed text-[var(--wonder-ink)]">
                {home.wayLead}
              </p>
              <p className="mt-3 text-base leading-relaxed text-[var(--wonder-muted)]">
                {home.wayBody}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <LinkButton href="/learning-approach" variant="secondary" size="md">
                  <span>Explore Our Learning Approach</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </LinkButton>
                <LinkButton href="/about" variant="ghost" size="md">
                  <span>Vision &amp; Mission</span>
                </LinkButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider tone="oat" />

      {/* 04. SIX LEARNING PILLARS */}
      <section className="bg-[var(--wonder-oat)] py-16 sm:py-20">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--wonder-forest)]">
              Holistic Early Curriculum
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[var(--wonder-plum)] sm:text-4xl">
              Six Learning Pillars
            </h2>
            <p className="mt-3 text-base text-[var(--wonder-ink)]/85">
              Every day weaves together curiosity, purposeful movement, creative
              making, thoughtful problem-solving, warm friendship and inclusive care
              alongside language and numeracy foundations.
            </p>
          </div>

          <div className="mt-10">
            <LearningPillarsGrid pillars={pillars} />
          </div>
        </div>
      </section>

      <SectionDivider tone="cream" />

      {/* 05. PROGRAMMES BY AGE */}
      <section className="bg-[var(--wonder-cream)] py-16 sm:py-20">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--wonder-forest)]">
                18 Months to 6 Years
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[var(--wonder-plum)] sm:text-4xl">
                Programmes Designed Around How Children Grow
              </h2>
              <p className="mt-3 text-base text-[var(--wonder-ink)]/85">
                Five clear age bands — from gentle first steps in Toddlers to
                confident school transition readiness in Kindergarten.
              </p>
            </div>
            <LinkButton href="/programmes" variant="outline" size="md">
              <span>Compare All Programmes</span>
              <ArrowRightIcon className="h-4 w-4" />
            </LinkButton>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {programmes.map((programme) => (
              <Link
                key={programme.id}
                href={`/programmes/${programme.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-[var(--wonder-ink)]/10 bg-white p-5 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--wonder-plum)]/40 hover:shadow-[var(--shadow-soft)]"
              >
                <div>
                  <span className="inline-block rounded-full bg-[var(--wonder-sunshine-soft)] px-3 py-1 text-xs font-bold text-[#5C3D00]">
                    {programme.ageLabel}
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-[var(--wonder-plum)]">
                    {programme.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--wonder-ink)]/85">
                    {programme.shortPromise}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-[var(--wonder-forest)]">
                  <span>View details</span>
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 06. A LOOK INSIDE */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-[var(--wonder-sage)] px-3 py-1 text-xs font-semibold text-[var(--wonder-forest)]">
                <span>Jamnagar Studio Environment</span>
              </div>
              <h2 className="mt-3 text-3xl font-bold text-[var(--wonder-plum)] sm:text-4xl">
                A Look Inside Our Spaces
              </h2>
              <p className="mt-3 text-base text-[var(--wonder-ink)]/85">
                Every space is thoughtfully crafted around child-height independence,
                natural daylight and calm sensory discovery.
              </p>
            </div>
            <LinkButton href="/spaces" variant="secondary" size="md">
              <span>Explore All 8 Spaces</span>
              <ArrowRightIcon className="h-4 w-4" />
            </LinkButton>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {previewSpaces.map((space) => (
              <Link
                key={space.id}
                href={`/spaces#${space.slug}`}
                className="group overflow-hidden rounded-3xl border border-[var(--wonder-ink)]/10 bg-[var(--wonder-cream)]/50 p-3.5 transition-all hover:border-[var(--wonder-plum)]/35 hover:bg-[var(--wonder-cream)]"
              >
                <VisualisationImage
                  src={space.imageUrl}
                  alt={space.altText}
                  showBadge={false}
                  aspectClassName="aspect-[16/10] rounded-2xl"
                />
                <div className="mt-3 px-1 pb-1">
                  <h3 className="text-xl font-bold text-[var(--wonder-plum)] group-hover:underline">
                    {space.name}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--wonder-muted)]">
                    {space.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 07. WHY PARENTS CHOOSE WONDERSPROUT */}
      <section className="bg-[var(--wonder-sage)] py-16 sm:py-20">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--wonder-forest)]">
              Why Parents Choose WonderSprout
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[var(--wonder-plum)] sm:text-4xl">
              A Child-Centred, Nature-Rich &amp; Playful Start
            </h2>
            <p className="mt-3 text-base text-[var(--wonder-ink)]/85">
              Our studio philosophy is crafted around five core commitments to how
              young children experience their day.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {home.whyChooseItems.map((item) => (
              <div
                key={item.title}
                className={`rounded-3xl border p-6 shadow-[var(--shadow-card)] ${whyAccentClasses[item.accent]}`}
              >
                <h3 className="text-xl font-bold text-[var(--wonder-plum)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--wonder-ink)]/90">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 08. PARENT PARTNERSHIP */}
      <section className="bg-[var(--wonder-plum)] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-[var(--wonder-sunshine)]">
                <CalendarIcon className="h-3.5 w-3.5" />
                <span>Home-School Synergy</span>
              </div>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                {home.parentPartnershipTitle}
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/90">
                {home.parentPartnershipSummary}
              </p>
              <p className="mt-3 inline-flex items-start gap-2 rounded-2xl bg-white/10 px-4 py-2.5 text-xs text-white/90 sm:text-sm">
                <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--wonder-sunshine)]" />
                <span>{home.parentWorkshopCadenceNote}</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <LinkButton href="/for-parents" variant="sunshine" size="lg">
                <span>Parent Partnership &amp; FAQs</span>
                <ArrowRightIcon className="h-4 w-4" />
              </LinkButton>
            </div>
          </div>
        </div>
      </section>

      {/* 09. PARENT VOICE (ONLY IF VERIFIED) OR LATEST AT WONDERSPROUT UPDATES */}
      <section className="bg-[var(--wonder-cream)] py-16 sm:py-20">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
          {testimonials.length > 0 ? (
            <div>
              <h2 className="text-3xl font-bold text-[var(--wonder-plum)] sm:text-4xl">
                Voices from WonderSprout Families
              </h2>
              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {testimonials.map((t) => (
                  <blockquote
                    key={t.id}
                    className="rounded-3xl border border-[var(--wonder-ink)]/10 bg-white p-6 shadow-[var(--shadow-card)]"
                  >
                    <p className="text-base leading-relaxed text-[var(--wonder-ink)]">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <footer className="mt-4 text-sm font-semibold text-[var(--wonder-plum)]">
                      — {t.parentDisplayName}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--wonder-forest)]">
                    Latest at WonderSprout
                  </p>
                  <h2 className="mt-2 text-3xl font-bold text-[var(--wonder-plum)] sm:text-4xl">
                    Studio Notes &amp; Philosophy Guides
                  </h2>
                </div>
                <LinkButton href="/updates" variant="outline" size="md">
                  <span>All Studio Updates</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </LinkButton>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {updates.slice(0, 3).map((post) => (
                  <Link
                    key={post.id}
                    href={`/updates/${post.slug}`}
                    className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--wonder-ink)]/10 bg-white p-5 shadow-[var(--shadow-card)] transition-all hover:-translate-y-0.5 hover:border-[var(--wonder-plum)]/35"
                  >
                    <div>
                      <span className="rounded-full bg-[var(--wonder-sage)] px-3 py-1 text-xs font-semibold text-[var(--wonder-forest)]">
                        {post.category}
                      </span>
                      <h3 className="mt-3 text-xl font-bold text-[var(--wonder-plum)] group-hover:underline">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--wonder-muted)]">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-[var(--wonder-forest)]">
                      <span>Read studio note</span>
                      <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <SectionDivider tone="oat" />

      {/* 10. VISIT & ENQUIRY CONVERSION SECTION */}
      <section id="enquire" className="scroll-mt-20 bg-[var(--wonder-oat)] py-16 sm:py-20">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--wonder-forest)]">
                Take the Next Step
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[var(--wonder-plum)] sm:text-4xl">
                {settings.primaryCtaLabel} for Your Child
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--wonder-ink)]/90">
                Tell us your child&apos;s age band and preferred Play Time Session. Our
                team will follow up to discuss programme fit and arrange a family
                studio visit.
              </p>

              <div className="mt-7 space-y-4 rounded-3xl border border-[var(--wonder-ink)]/10 bg-white p-6 shadow-[var(--shadow-card)]">
                <div className="flex items-start gap-3">
                  <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--wonder-plum)]" />
                  <div>
                    <h3 className="font-[family-name:var(--font-jakarta)] text-sm font-bold text-[var(--wonder-ink)]">
                      Studio Location ({settings.locationCity})
                    </h3>
                    {settings.mapsUrl ? (
                      <a
                        href={settings.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 block text-sm text-[var(--wonder-ink)]/90 underline decoration-[var(--wonder-forest)]/45 underline-offset-4 hover:text-[var(--wonder-forest)]"
                      >
                        <span>{settings.addressDraft}</span>
                        <span className="sr-only"> (opens in Google Maps)</span>
                      </a>
                    ) : (
                      <p className="mt-1 text-sm text-[var(--wonder-muted)]">
                        {settings.addressDraft}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-[var(--wonder-ink)]/8 pt-4">
                  <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--wonder-forest)]" />
                  <div>
                    <h3 className="font-[family-name:var(--font-jakarta)] text-sm font-bold text-[var(--wonder-ink)]">
                      Play Time Sessions (IST)
                    </h3>
                    <p className="mt-1 text-sm text-[var(--wonder-muted)]">
                      7:30–9:30 AM • 9:30–11:30 AM • 11:30 AM–1:30 PM • 4:00–6:00 PM •
                      6:00–8:00 PM
                    </p>
                    <p className="mt-1 text-xs text-[var(--wonder-muted)]">
                      Five flexible two-hour Play Time Sessions across the day.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm
                defaultProgramme={defaultProgramme}
                defaultAgeBand={defaultAgeBand}
                defaultSession={defaultSession}
                ctaLabel={settings.primaryCtaLabel}
                turnstileSiteKey={turnstileConfig.turnstileSiteKey}
                turnstileDevBypass={turnstileConfig.turnstileDevBypass}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
