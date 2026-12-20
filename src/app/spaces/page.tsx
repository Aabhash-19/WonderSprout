import type { Metadata } from "next";
import { SpacesGallery } from "@/components/gallery/SpacesGallery";
import { ArrowRightIcon, SproutAccentIcon } from "@/components/icons/WonderIcons";
import { LinkButton } from "@/components/ui/Button";
import { getFacilitySpaces, getSiteSettings } from "@/lib/content/repository";

export const metadata: Metadata = {
  title: "Our Spaces — Learning Studio Environment in Jamnagar",
  description:
    "Explore WonderSprout's learning environment in Jamnagar: Covered Porch, Activity Studios, Sensory Exploration Room, Pretend Play, Arrival Zone and Back Yard.",
  alternates: { canonical: "/spaces" },
};

export default async function SpacesPage() {
  const [settings, spaces] = await Promise.all([
    getSiteSettings(),
    getFacilitySpaces(),
  ]);

  return (
    <div className="bg-[var(--wonder-cream)]">
      <section className="mx-auto max-w-[var(--container-max)] px-4 pt-10 pb-16 sm:px-6 lg:px-8 lg:pt-14">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-[var(--wonder-sage)] px-3.5 py-1 text-xs font-semibold text-[var(--wonder-forest)]">
            <SproutAccentIcon className="h-4 w-4" />
            <span>Our Studio Environment • 8 Learning Zones</span>
          </div>
          <h1 className="mt-4 text-4xl font-bold text-[var(--wonder-plum)] sm:text-5xl">
            Calm, Child-Height Spaces Designed for Wonder
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--wonder-ink)]/90 sm:text-lg">
            Every zone in WonderSprout&apos;s Jamnagar studio is purposefully
            shaped for natural daylight, tactile curiosity, active climbing and
            imaginative social play. Our Sensory Exploration Room is crafted as an
            everyday tactile discovery environment where toddlers explore textures,
            light and calm play.
          </p>
        </div>

        <div className="mt-8">
          <SpacesGallery spaces={spaces} />
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-3xl bg-[var(--wonder-plum)] p-7 text-white sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Would you like to arrange a family visit?
            </h2>
            <p className="mt-2 text-sm text-white/90 sm:text-base">
              Submit an enquiry to explore Play Time Sessions and schedule a studio
              walk-through with our team.
            </p>
          </div>
          <LinkButton href="/#enquire" variant="sunshine" size="lg">
            <span>{settings.primaryCtaLabel}</span>
            <ArrowRightIcon className="h-4 w-4" />
          </LinkButton>
        </div>
      </section>
    </div>
  );
}
