import { getSanityClient } from "@/lib/sanity/client";
import {
  CURRICULUM_STRANDS_QUERY,
  FACILITY_SPACES_QUERY,
  FAQS_QUERY,
  HOME_PAGE_QUERY,
  LEARNING_PILLARS_QUERY,
  PROGRAMMES_QUERY,
  SESSION_SLOTS_QUERY,
  SITE_SETTINGS_QUERY,
  STUDIO_EVENTS_QUERY,
  TESTIMONIALS_QUERY,
  UPDATES_QUERY,
  urlForSanityImage,
} from "@/lib/sanity/queries";
import {
  seedComparisonRows,
  seedCurriculumStrands,
  seedEvents,
  seedFacilitySpaces,
  seedFaqs,
  seedHomePage,
  seedLeadershipTeam,
  seedLearningPillars,
  seedMissionThemes,
  seedProgrammes,
  seedSessionSlots,
  seedSharedVision,
  seedSiteSettings,
  seedTestimonials,
  seedUpdates,
  seedVision,
} from "@/lib/content/seed";
import type {
  CurriculumStrand,
  FAQItem,
  FacilitySpace,
  HomePageContent,
  LearningPillar,
  Programme,
  ProgrammeSlug,
  SessionSlot,
  SiteSettings,
  StudioEvent,
  UpdatePost,
  VerifiedTestimonial,
} from "@/types/content";

async function safeSanityFetch<T>(query: string): Promise<T | null> {
  const client = getSanityClient();
  if (!client) return null;
  try {
    return await client.fetch<T>(
      query,
      {},
      { next: { revalidate: 300, tags: ["sanity-content"] } }
    );
  } catch {
    return null;
  }
}

export function mergeSiteSettings(
  cmsData: Partial<SiteSettings> | null | undefined
): SiteSettings {
  if (!cmsData) return seedSiteSettings;
  return {
    ...seedSiteSettings,
    ...cmsData,
    phone: cmsData.phone || null,
    whatsappNumber: cmsData.whatsappNumber || null,
    email: cmsData.email || null,
    mapsUrl: cmsData.mapsUrl || seedSiteSettings.mapsUrl,
    socialLinks: Array.isArray(cmsData.socialLinks) ? cmsData.socialLinks : [],
  };
}

export function filterVerifiedTestimonials(
  items: VerifiedTestimonial[] | null | undefined
): VerifiedTestimonial[] {
  if (!Array.isArray(items)) return [];
  return items.filter(
    (item) =>
      item.permissionConfirmed === true &&
      item.publicationStatus === "published" &&
      Boolean(item.quote?.trim()) &&
      Boolean(item.parentDisplayName?.trim())
  );
}

export function filterActiveEvents(
  items: StudioEvent[] | null | undefined,
  now = new Date()
): StudioEvent[] {
  if (!Array.isArray(items)) return seedEvents;
  return items.filter((evt) => {
    if (evt.status === "archived") return false;
    if (evt.endDateTime) {
      const end = new Date(evt.endDateTime);
      if (!Number.isNaN(end.getTime()) && end < now) return false;
    } else if (evt.dateTime) {
      const start = new Date(evt.dateTime);
      if (!Number.isNaN(start.getTime()) && start < now) return false;
    }
    return true;
  });
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const raw = await safeSanityFetch<Partial<SiteSettings>>(SITE_SETTINGS_QUERY);
  return mergeSiteSettings(raw);
}

export async function getHomePageContent(): Promise<HomePageContent> {
  const raw = await safeSanityFetch<
    Partial<HomePageContent> & { heroImage?: unknown; heroMobileImage?: unknown }
  >(HOME_PAGE_QUERY);
  if (!raw) return seedHomePage;

  const heroImageUrl = urlForSanityImage(raw.heroImage) || seedHomePage.heroImageUrl;
  const heroMobileImageUrl =
    urlForSanityImage(raw.heroMobileImage) || seedHomePage.heroMobileImageUrl;

  return {
    ...seedHomePage,
    ...raw,
    heroImageUrl,
    heroMobileImageUrl,
    trustItems:
      Array.isArray(raw.trustItems) && raw.trustItems.length > 0
        ? raw.trustItems
        : seedHomePage.trustItems,
    whyChooseItems:
      Array.isArray(raw.whyChooseItems) && raw.whyChooseItems.length > 0
        ? raw.whyChooseItems
        : seedHomePage.whyChooseItems,
  };
}

export async function getLearningPillars(): Promise<LearningPillar[]> {
  const raw = await safeSanityFetch<Array<LearningPillar & { _id?: string }>>(
    LEARNING_PILLARS_QUERY
  );
  if (!raw || raw.length === 0) return seedLearningPillars;
  return raw.map((item, idx) => ({
    ...seedLearningPillars[idx % seedLearningPillars.length],
    ...item,
    id: item._id || item.id || `pillar-${idx + 1}`,
  }));
}

export async function getCurriculumStrands(): Promise<CurriculumStrand[]> {
  const raw = await safeSanityFetch<Array<CurriculumStrand & { _id?: string }>>(
    CURRICULUM_STRANDS_QUERY
  );
  if (!raw || raw.length === 0) return seedCurriculumStrands;
  return raw.map((item, idx) => ({
    ...seedCurriculumStrands[idx % seedCurriculumStrands.length],
    ...item,
    id: item._id || item.id || `strand-${idx + 1}`,
  }));
}

export async function getProgrammes(): Promise<Programme[]> {
  const raw = await safeSanityFetch<
    Array<Programme & { _id?: string; image?: unknown; mobileImage?: unknown }>
  >(PROGRAMMES_QUERY);
  if (!raw || raw.length === 0) return seedProgrammes;

  return raw.map((item, idx) => {
    const seedMatch =
      seedProgrammes.find((p) => p.slug === item.slug) ??
      seedProgrammes[idx % seedProgrammes.length];
    return {
      ...seedMatch,
      ...item,
      id: item._id || seedMatch.id,
      imageUrl: urlForSanityImage(item.image) || seedMatch.imageUrl,
      mobileImageUrl: urlForSanityImage(item.mobileImage) || seedMatch.mobileImageUrl,
    };
  });
}

export async function getProgrammeBySlug(slug: string): Promise<Programme | null> {
  const programmes = await getProgrammes();
  return programmes.find((p) => p.slug === (slug as ProgrammeSlug)) ?? null;
}

export async function getFacilitySpaces(): Promise<FacilitySpace[]> {
  const raw = await safeSanityFetch<
    Array<FacilitySpace & { _id?: string; image?: unknown; mobileImage?: unknown }>
  >(FACILITY_SPACES_QUERY);
  if (!raw || raw.length === 0) return seedFacilitySpaces;

  return raw.map((item, idx) => {
    const seedMatch =
      seedFacilitySpaces.find((s) => s.slug === item.slug) ??
      seedFacilitySpaces[idx % seedFacilitySpaces.length];
    return {
      ...seedMatch,
      ...item,
      id: item._id || seedMatch.id,
      imageUrl: urlForSanityImage(item.image) || seedMatch.imageUrl,
      mobileImageUrl: urlForSanityImage(item.mobileImage) || seedMatch.mobileImageUrl,
    };
  });
}

export async function getSessionSlots(): Promise<SessionSlot[]> {
  const raw = await safeSanityFetch<Array<SessionSlot & { _id?: string }>>(
    SESSION_SLOTS_QUERY
  );
  if (!raw || raw.length === 0) return seedSessionSlots;

  return raw.map((item, idx) => ({
    ...seedSessionSlots[idx % seedSessionSlots.length],
    ...item,
    id: item._id || `slot-${idx + 1}`,
    programmeNames:
      Array.isArray(item.programmeNames) && item.programmeNames.length > 0
        ? item.programmeNames.filter(Boolean)
        : ["Confirm programme eligibility with studio"],
  }));
}

export async function getActiveEvents(): Promise<StudioEvent[]> {
  const raw = await safeSanityFetch<Array<StudioEvent & { _id?: string }>>(
    STUDIO_EVENTS_QUERY
  );
  if (!raw || raw.length === 0) return filterActiveEvents(seedEvents);
  return filterActiveEvents(
    raw.map((item, idx) => ({
      ...item,
      id: item._id || `evt-${idx + 1}`,
    }))
  );
}

export async function getFaqs(): Promise<FAQItem[]> {
  const raw = await safeSanityFetch<Array<FAQItem & { _id?: string }>>(FAQS_QUERY);
  if (!raw || raw.length === 0) return seedFaqs;
  return raw.map((item, idx) => ({
    ...item,
    id: item._id || `faq-${idx + 1}`,
  }));
}

export async function getUpdates(): Promise<UpdatePost[]> {
  const raw = await safeSanityFetch<
    Array<UpdatePost & { _id?: string; coverImage?: unknown }>
  >(UPDATES_QUERY);
  if (!raw || raw.length === 0) return seedUpdates;

  return raw.map((item, idx) => {
    const seedMatch =
      seedUpdates.find((u) => u.slug === item.slug) ??
      seedUpdates[idx % seedUpdates.length];
    return {
      ...seedMatch,
      ...item,
      id: item._id || seedMatch.id,
      coverImage: urlForSanityImage(item.coverImage) || seedMatch.coverImage,
    };
  });
}

export async function getUpdateBySlug(slug: string): Promise<UpdatePost | null> {
  const updates = await getUpdates();
  return updates.find((item) => item.slug === slug) ?? null;
}

export async function getVerifiedTestimonials(): Promise<VerifiedTestimonial[]> {
  const raw = await safeSanityFetch<
    Array<VerifiedTestimonial & { _id?: string }>
  >(TESTIMONIALS_QUERY);
  if (!raw || raw.length === 0) return filterVerifiedTestimonials(seedTestimonials);
  return filterVerifiedTestimonials(
    raw.map((item, idx) => ({
      ...item,
      id: item._id || `testimonial-${idx + 1}`,
    }))
  );
}

export function getAboutContent() {
  return {
    vision: seedVision,
    sharedVision: seedSharedVision,
    leadershipTeam: seedLeadershipTeam,
    missionThemes: seedMissionThemes,
    comparisonRows: seedComparisonRows,
    values: [
      {
        title: "Curiosity",
        detail: "Honouring children's natural questions and unhurried sense of wonder.",
      },
      {
        title: "Compassion",
        detail: "Warm, empathetic relationships across educators, peers and families.",
      },
      {
        title: "Independence",
        detail: "Child-height tools and calm routines that nurture everyday self-reliance.",
      },
      {
        title: "Inclusion",
        detail: "Welcoming diverse learners and valuing each child's individual pace.",
      },
      {
        title: "Respect for Nature",
        detail: "Natural textures, light and outdoor exploration woven into daily play.",
      },
      {
        title: "Joyful Exploration",
        detail: "Play-led discovery that builds positive lifelong feelings about learning.",
      },
    ],
  };
}
