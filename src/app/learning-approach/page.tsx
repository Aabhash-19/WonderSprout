import type { Metadata } from "next";
import { ArrowRightIcon, PillarIcon, SproutAccentIcon } from "@/components/icons/WonderIcons";
import { LinkButton } from "@/components/ui/Button";
import {
  getCurriculumStrands,
  getLearningPillars,
  getSiteSettings,
} from "@/lib/content/repository";

export const metadata: Metadata = {
  title: "Learning Approach — Six Pillars & Curriculum Strands",
  description:
    "Explore WonderSprout's Finnish & Nordic inspired, Montessori-based learning philosophy, six core pillars (Explore, Move, Create, Think, Connect, Include), and language & numeracy strands.",
  alternates: { canonical: "/learning-approach" },
};

export default async function LearningApproachPage() {
  const [settings, pillars, strands] = await Promise.all([
    getSiteSettings(),
    getLearningPillars(),
    getCurriculumStrands(),
  ]);

  return (
    <div className="bg-[var(--wonder-cream)]">
      {/* Intro */}
      <section className="mx-auto max-w-[var(--container-max)] px-4 pt-10 pb-12 sm:px-6 lg:px-8 lg:pt-14">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-[var(--wonder-sage)] px-3.5 py-1 text-xs font-semibold text-[var(--wonder-forest)]">
            <SproutAccentIcon className="h-4 w-4" />
            <span>Our Learning Approach</span>
          </div>
          <h1 className="mt-4 text-4xl font-bold text-[var(--wonder-plum)] sm:text-5xl">
            Play-Led, Child-Centred &amp; Rooted in Real-Life Experiences
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--wonder-ink)]/90 sm:text-lg">
            At WonderSprout, we follow a Finnish &amp; Nordic inspired,
            Montessori-based approach that is play-led, child-centred and rooted
            in real-life experiences. We nurture curious, confident, compassionate
            and independent young learners through exploration, movement, creativity,
            problem-solving and meaningful human connection.
          </p>
        </div>
      </section>

      {/* Six Learning Pillars Detailed */}
      <section className="mx-auto max-w-[var(--container-max)] px-4 pb-16 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-[var(--wonder-plum)] sm:text-4xl">
          The Six WonderSprout Learning Pillars
        </h2>
        <p className="mt-2 max-w-2xl text-base text-[var(--wonder-muted)]">
          Six interconnected lenses guiding how educators prepare materials, spaces
          and daily invitations for children aged {settings.ageRangeLabel}.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {pillars.map((pillar) => (
            <article
              key={pillar.id}
              id={pillar.slug}
              className="scroll-mt-24 rounded-3xl border border-[var(--wonder-ink)]/10 bg-white p-6 shadow-[var(--shadow-card)] sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--wonder-plum-soft)] text-[var(--wonder-plum)]">
                  <PillarIcon iconKey={pillar.iconKey} className="h-6 w-6" />
                </span>
                <span className="rounded-full bg-[var(--wonder-sunshine-soft)] px-3 py-1 text-xs font-bold text-[#5C3D00]">
                  {pillar.shortLabel}
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-bold text-[var(--wonder-plum)]">
                {pillar.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--wonder-ink)]/90 sm:text-base">
                {pillar.description}
              </p>

              <div className="mt-4 rounded-2xl bg-[var(--wonder-cream)] p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--wonder-forest)]">
                  In the Studio
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--wonder-ink)]/90">
                  {pillar.inPractice}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Curriculum Strands: Language & Numeracy */}
      <section className="bg-[var(--wonder-oat)] py-16 sm:py-20">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--wonder-forest)]">
              Core Curriculum Strands
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[var(--wonder-plum)] sm:text-4xl">
              Language &amp; Numeracy Through Joyful Discovery
            </h2>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {strands.map((strand) => (
              <div
                key={strand.id}
                className="rounded-3xl border border-[var(--wonder-ink)]/10 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--wonder-sage)] text-[var(--wonder-forest)]">
                    <PillarIcon iconKey={strand.iconKey} className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-2xl font-bold text-[var(--wonder-plum)]">
                      {strand.name}
                    </h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-[var(--wonder-forest)]">
                      {strand.descriptor}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[var(--wonder-ink)]/90 sm:text-base">
                  {strand.summary}
                </p>

                <ul className="mt-5 space-y-2 text-sm text-[var(--wonder-ink)]/85">
                  {strand.activities.map((activity) => (
                    <li key={activity} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--wonder-leaf)]"
                        aria-hidden="true"
                      />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 border-t border-[var(--wonder-ink)]/10 pt-3 text-xs font-medium text-[var(--wonder-muted)]">
                  {strand.ageApplicability}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 360-Degree Observation Explanation */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[var(--wonder-plum)]/20 bg-[var(--wonder-plum-soft)]/50 p-6 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--wonder-plum)]">
              Thoughtful Family Communication
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[var(--wonder-plum)] sm:text-3xl">
              How Our 360-Degree Observation Practice Works
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--wonder-ink)]/90">
              In place of stressful periodic testing or comparative ranking,
              WonderSprout educators use continuous everyday observation to notice
              each child&apos;s emerging interests, comfort, social confidence and
              coordination. These observations guide how studio invitations are
              adapted and form the basis of private, supportive conversations with
              parents — never public developmental labels or clinical assessments.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <LinkButton href="/programmes" variant="primary" size="md">
                <span>Explore Age Programmes</span>
                <ArrowRightIcon className="h-4 w-4" />
              </LinkButton>
              <LinkButton href="/spaces" variant="outline" size="md">
                <span>Tour Planned Spaces</span>
              </LinkButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
