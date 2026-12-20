export type ProgrammeSlug =
  | "toddlers"
  | "play-group"
  | "pre-nursery"
  | "nursery"
  | "kindergarten";

export type PillarIconKey =
  | "explore"
  | "move"
  | "create"
  | "think"
  | "connect"
  | "include"
  | "language"
  | "numeracy";

export type AssetType = "design-render" | "real-photo" | "illustration";

export type SessionAvailabilityStatus =
  | "pending-confirmation"
  | "available"
  | "limited"
  | "waitlist"
  | "not-currently-offered";

export interface SeoFields {
  title: string;
  description: string;
  ogImage?: string;
}

export interface SiteSettings {
  brandName: string;
  studioDescriptor: string;
  showRegisteredSymbol: boolean;
  positioningLine: string;
  ageRangeLabel: string;
  tagline: string;
  secondaryTagline: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  locationCity: string;
  locationState: string;
  addressDraft: string;
  addressConfirmed: boolean;
  mapsUrl: string | null;
  phone: string | null;
  whatsappNumber: string | null;
  email: string | null;
  businessHoursNote: string;
  admissionsStatusNote: string;
  socialLinks: Array<{ platform: string; url: string; label: string }>;
  copyrightOwner: string;
}

export interface LearningPillar {
  id: string;
  slug: string;
  name: string;
  shortLabel: string;
  description: string;
  inPractice: string;
  iconKey: PillarIconKey;
  accentToken: "plum" | "forest" | "leaf" | "sunshine" | "sky" | "rose";
  order: number;
}

export interface CurriculumStrand {
  id: string;
  slug: string;
  name: string;
  descriptor: string;
  summary: string;
  activities: string[];
  ageApplicability: string;
  iconKey: PillarIconKey;
  order: number;
}

export interface Programme {
  id: string;
  slug: ProgrammeSlug;
  name: string;
  ageLabel: string;
  minAgeMonths: number;
  maxAgeMonths: number;
  shortPromise: string;
  summary: string;
  typicalSessionExperiences: string[];
  skillsSupported: string[];
  practicalNotes: string[];
  confirmationStatus: "pending-owner-confirmation" | "confirmed";
  confirmationNote: string;
  featuredPillars: string[];
  curriculumFocus: string[];
  suggestedSessionLabels: string[];
  spaceSlug: string;
  imageUrl: string;
  mobileImageUrl?: string;
  imageAlt: string;
  imageType: AssetType;
  faqs: Array<{ question: string; answer: string }>;
  order: number;
  seo: SeoFields;
}

export interface FacilitySpace {
  id: string;
  slug: string;
  name: string;
  zone: "Arrival & Outdoor" | "Active Play" | "Learning & Sensory";
  summary: string;
  learningPurpose: string;
  highlights: string[];
  assetType: AssetType;
  visualisationLabel: string;
  imageUrl: string;
  mobileImageUrl?: string;
  altText: string;
  cautionNote?: string;
  order: number;
}

export interface SessionSlot {
  id: string;
  label: string;
  startTime: string;
  endTime: string;
  timeZone: string;
  operatingDays: string;
  programmeNames: string[];
  status: SessionAvailabilityStatus;
  statusLabel: string;
  notes: string;
  order: number;
}

export interface StudioEvent {
  id: string;
  slug: string;
  title: string;
  cadenceLabel: string;
  dateTime?: string | null;
  endDateTime?: string | null;
  eventType: "Parent Workshop" | "Studio Update" | "Open Visit";
  audience: string;
  summary: string;
  registrationLabel: string;
  status: "pending-confirmation" | "upcoming" | "open" | "archived";
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "Admissions & Visits" | "Programmes & Routine" | "Parent Partnership & Privacy";
  confirmationStatus: "confirmed" | "pending-owner-confirmation";
  order: number;
}

export interface UpdatePost {
  id: string;
  slug: string;
  title: string;
  publishedAt: string;
  category: "Studio Notice" | "Parent Partnership" | "Learning Philosophy";
  excerpt: string;
  body: string[];
  coverImage: string;
  coverAlt: string;
  imageType: AssetType;
  seo: SeoFields;
}

export interface VerifiedTestimonial {
  id: string;
  quote: string;
  parentDisplayName: string;
  permissionConfirmed: boolean;
  date: string;
  publicationStatus: "draft" | "published";
}

export interface ComparisonRow {
  aspect: string;
  traditional: string;
  montessori: string;
}

export interface LeadershipMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  imageAlt: string;
}

export interface HomePageContent {
  heroHeadline: string;
  heroSupportingLine: string;
  heroBadge: string;
  heroImageUrl: string;
  heroMobileImageUrl: string;
  heroImageAlt: string;
  heroVisualisationCaption: string;
  trustItems: Array<{ label: string; detail: string }>;
  wayTitle: string;
  wayLead: string;
  wayBody: string;
  whyChooseItems: Array<{
    title: string;
    description: string;
    accent: "sunshine" | "leaf" | "plum" | "sky" | "forest";
  }>;
  parentPartnershipTitle: string;
  parentPartnershipSummary: string;
  parentWorkshopCadenceNote: string;
  seo: SeoFields;
}
