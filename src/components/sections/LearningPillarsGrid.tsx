import Link from "next/link";
import { ArrowRightIcon, PillarIcon } from "@/components/icons/WonderIcons";
import type { LearningPillar } from "@/types/content";

const accentStyles: Record<
  LearningPillar["accentToken"],
  { cardBg: string; iconBg: string; iconColor: string; pillBg: string }
> = {
  leaf: {
    cardBg: "bg-white border-[var(--wonder-leaf)]/25 hover:border-[var(--wonder-leaf)]/60",
    iconBg: "bg-[var(--wonder-leaf-soft)]",
    iconColor: "text-[var(--wonder-forest)]",
    pillBg: "bg-[var(--wonder-leaf-soft)] text-[var(--wonder-forest)]",
  },
  sky: {
    cardBg: "bg-white border-[var(--wonder-sky-ink)]/20 hover:border-[var(--wonder-sky-ink)]/50",
    iconBg: "bg-[var(--wonder-sky-soft)]",
    iconColor: "text-[var(--wonder-sky-ink)]",
    pillBg: "bg-[var(--wonder-sky-soft)] text-[var(--wonder-sky-ink)]",
  },
  plum: {
    cardBg: "bg-white border-[var(--wonder-plum)]/20 hover:border-[var(--wonder-plum)]/55",
    iconBg: "bg-[var(--wonder-plum-soft)]",
    iconColor: "text-[var(--wonder-plum)]",
    pillBg: "bg-[var(--wonder-plum-soft)] text-[var(--wonder-plum)]",
  },
  sunshine: {
    cardBg: "bg-white border-[var(--wonder-sunshine)]/45 hover:border-[var(--wonder-sunshine)]",
    iconBg: "bg-[var(--wonder-sunshine-soft)]",
    iconColor: "text-[#7A5200]",
    pillBg: "bg-[var(--wonder-sunshine-soft)] text-[#5C3D00]",
  },
  forest: {
    cardBg: "bg-white border-[var(--wonder-forest)]/25 hover:border-[var(--wonder-forest)]/55",
    iconBg: "bg-[var(--wonder-sage)]",
    iconColor: "text-[var(--wonder-forest)]",
    pillBg: "bg-[var(--wonder-sage)] text-[var(--wonder-forest)]",
  },
  rose: {
    cardBg: "bg-white border-[var(--wonder-rose-ink)]/20 hover:border-[var(--wonder-rose-ink)]/50",
    iconBg: "bg-[var(--wonder-rose-soft)]",
    iconColor: "text-[var(--wonder-rose-ink)]",
    pillBg: "bg-[var(--wonder-rose-soft)] text-[var(--wonder-rose-ink)]",
  },
};

export function LearningPillarsGrid({ pillars }: { pillars: LearningPillar[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {pillars.map((pillar) => {
        const style = accentStyles[pillar.accentToken] || accentStyles.leaf;
        return (
          <Link
            key={pillar.id}
            href={`/learning-approach#${pillar.slug}`}
            className={`group flex flex-col justify-between rounded-3xl border p-6 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)] ${style.cardBg}`}
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${style.iconBg} ${style.iconColor}`}
                >
                  <PillarIcon iconKey={pillar.iconKey} className="h-6 w-6" />
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${style.pillBg}`}
                >
                  {pillar.shortLabel}
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-bold text-[var(--wonder-plum)]">
                {pillar.name}
              </h3>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-[var(--wonder-ink)]/85">
                {pillar.description}
              </p>
            </div>

            <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-[var(--wonder-forest)]">
              <span>See how it looks in practice</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
