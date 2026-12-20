import { createImageUrlBuilder } from "@sanity/image-url";
import { isSanityConfigured, sanityEnv } from "./env";

const builder = isSanityConfigured()
  ? createImageUrlBuilder({
      projectId: sanityEnv.projectId,
      dataset: sanityEnv.dataset,
    })
  : null;

export function urlForSanityImage(source: unknown): string | null {
  if (!builder || !source) return null;
  try {
    return builder
      .image(source as Parameters<typeof builder.image>[0])
      .auto("format")
      .quality(85)
      .url();
  } catch {
    return null;
  }
}

export const SITE_SETTINGS_QUERY = `*[_type == "siteSettings"][0]{
  brandName,
  studioDescriptor,
  showRegisteredSymbol,
  positioningLine,
  ageRangeLabel,
  tagline,
  secondaryTagline,
  primaryCtaLabel,
  secondaryCtaLabel,
  locationCity,
  locationState,
  addressDraft,
  addressConfirmed,
  mapsUrl,
  phone,
  whatsappNumber,
  email,
  businessHoursNote,
  admissionsStatusNote,
  socialLinks,
  copyrightOwner
}`;

export const HOME_PAGE_QUERY = `*[_type == "homePage"][0]{
  heroHeadline,
  heroSupportingLine,
  heroBadge,
  heroImage,
  heroMobileImage,
  heroImageAlt,
  heroVisualisationCaption,
  trustItems,
  wayTitle,
  wayLead,
  wayBody,
  whyChooseItems,
  parentPartnershipTitle,
  parentPartnershipSummary,
  parentWorkshopCadenceNote,
  seo
}`;

export const LEARNING_PILLARS_QUERY = `*[_type == "learningPillar"] | order(order asc){
  _id,
  "slug": slug.current,
  name,
  shortLabel,
  description,
  inPractice,
  iconKey,
  accentToken,
  order
}`;

export const CURRICULUM_STRANDS_QUERY = `*[_type == "curriculumStrand"] | order(order asc){
  _id,
  "slug": slug.current,
  name,
  descriptor,
  summary,
  activities,
  ageApplicability,
  iconKey,
  order
}`;

export const PROGRAMMES_QUERY = `*[_type == "programme" && status != "archived"] | order(order asc){
  _id,
  "slug": slug.current,
  name,
  ageLabel,
  minAgeMonths,
  maxAgeMonths,
  shortPromise,
  summary,
  typicalSessionExperiences,
  skillsSupported,
  practicalNotes,
  confirmationStatus,
  confirmationNote,
  featuredPillars,
  curriculumFocus,
  suggestedSessionLabels,
  spaceSlug,
  image,
  mobileImage,
  imageAlt,
  imageType,
  faqs,
  order,
  seo
}`;

export const FACILITY_SPACES_QUERY = `*[_type == "facilitySpace"] | order(order asc){
  _id,
  "slug": slug.current,
  name,
  zone,
  summary,
  learningPurpose,
  highlights,
  assetType,
  visualisationLabel,
  image,
  mobileImage,
  altText,
  cautionNote,
  order
}`;

export const SESSION_SLOTS_QUERY = `*[_type == "sessionSlot" && (
  !defined(validityEnd) || validityEnd >= now()
)] | order(order asc){
  _id,
  label,
  startTime,
  endTime,
  timeZone,
  operatingDays,
  "programmeNames": programmeRefs[]->name,
  status,
  statusLabel,
  notes,
  order
}`;

export const STUDIO_EVENTS_QUERY = `*[_type == "event" && status != "archived"] | order(dateTime asc){
  _id,
  "slug": slug.current,
  title,
  cadenceLabel,
  dateTime,
  endDateTime,
  eventType,
  audience,
  summary,
  registrationLabel,
  status
}`;

export const FAQS_QUERY = `*[_type == "faq" && publicationStatus == "published"] | order(order asc){
  _id,
  question,
  answer,
  category,
  confirmationStatus,
  order
}`;

export const UPDATES_QUERY = `*[_type == "updatePost"] | order(publishedAt desc){
  _id,
  "slug": slug.current,
  title,
  publishedAt,
  category,
  excerpt,
  body,
  coverImage,
  coverAlt,
  imageType,
  seo
}`;

export const TESTIMONIALS_QUERY = `*[_type == "testimonial" && permissionConfirmed == true && publicationStatus == "published"] | order(date desc){
  _id,
  quote,
  parentDisplayName,
  permissionConfirmed,
  date,
  publicationStatus
}`;
