/**
 * Seeds Sanity CMS dataset with the verified WonderSprout content inventory.
 * Usage:
 *   NEXT_PUBLIC_SANITY_PROJECT_ID=... SANITY_API_WRITE_TOKEN=... npm run seed:sanity
 */
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@sanity/client";
import {
  seedCurriculumStrands,
  seedEvents,
  seedFacilitySpaces,
  seedFaqs,
  seedHomePage,
  seedLearningPillars,
  seedProgrammes,
  seedSessionSlots,
  seedSiteSettings,
  seedUpdates,
} from "../src/lib/content/seed";

async function main() {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
  const token = process.env.SANITY_API_WRITE_TOKEN;

  if (!projectId || !token) {
    console.error(
      "Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN."
    );
    process.exit(1);
  }

  const client = createClient({
    projectId,
    dataset,
    apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-12-01",
    token,
    useCdn: false,
  });

  const uploadedAssets = new Map<string, string>();
  async function uploadPublicImage(publicRelativePath: string) {
    if (uploadedAssets.has(publicRelativePath)) {
      return uploadedAssets.get(publicRelativePath)!;
    }
    const absolutePath = path.join(
      process.cwd(),
      "public",
      publicRelativePath.replace(/^\//, "")
    );
    if (!fs.existsSync(absolutePath)) {
      return null;
    }
    const asset = await client.assets.upload(
      "image",
      fs.createReadStream(absolutePath),
      {
        filename: path.basename(absolutePath),
      }
    );
    uploadedAssets.set(publicRelativePath, asset._id);
    return asset._id;
  }

  console.log("Seeding Site Settings & Home Page...");
  await client.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    ...seedSiteSettings,
  });

  const heroAssetId = await uploadPublicImage(seedHomePage.heroImageUrl);
  const heroMobileAssetId = await uploadPublicImage(seedHomePage.heroMobileImageUrl);
  await client.createOrReplace({
    _id: "homePage",
    _type: "homePage",
    heroHeadline: seedHomePage.heroHeadline,
    heroSupportingLine: seedHomePage.heroSupportingLine,
    heroBadge: seedHomePage.heroBadge,
    ...(heroAssetId
      ? {
          heroImage: {
            _type: "image",
            asset: { _type: "reference", _ref: heroAssetId },
          },
        }
      : {}),
    ...(heroMobileAssetId
      ? {
          heroMobileImage: {
            _type: "image",
            asset: { _type: "reference", _ref: heroMobileAssetId },
          },
        }
      : {}),
    heroImageAlt: seedHomePage.heroImageAlt,
    heroVisualisationCaption: seedHomePage.heroVisualisationCaption,
    trustItems: seedHomePage.trustItems,
    wayTitle: seedHomePage.wayTitle,
    wayLead: seedHomePage.wayLead,
    wayBody: seedHomePage.wayBody,
    whyChooseItems: seedHomePage.whyChooseItems,
    parentPartnershipTitle: seedHomePage.parentPartnershipTitle,
    parentPartnershipSummary: seedHomePage.parentPartnershipSummary,
    parentWorkshopCadenceNote: seedHomePage.parentWorkshopCadenceNote,
    seo: seedHomePage.seo,
  });

  console.log("Seeding Learning Pillars & Curriculum Strands...");
  for (const pillar of seedLearningPillars) {
    await client.createOrReplace({
      _id: pillar.id,
      _type: "learningPillar",
      name: pillar.name,
      slug: { _type: "slug", current: pillar.slug },
      shortLabel: pillar.shortLabel,
      description: pillar.description,
      inPractice: pillar.inPractice,
      iconKey: pillar.iconKey,
      accentToken: pillar.accentToken,
      order: pillar.order,
    });
  }

  for (const strand of seedCurriculumStrands) {
    await client.createOrReplace({
      _id: strand.id,
      _type: "curriculumStrand",
      name: strand.name,
      slug: { _type: "slug", current: strand.slug },
      descriptor: strand.descriptor,
      summary: strand.summary,
      activities: strand.activities,
      ageApplicability: strand.ageApplicability,
      iconKey: strand.iconKey,
      order: strand.order,
    });
  }

  console.log("Seeding Programmes, Spaces, Sessions, Events, FAQs & Updates...");
  for (const prog of seedProgrammes) {
    const imgId = await uploadPublicImage(prog.imageUrl);
    await client.createOrReplace({
      _id: prog.id,
      _type: "programme",
      name: prog.name,
      slug: { _type: "slug", current: prog.slug },
      ageLabel: prog.ageLabel,
      minAgeMonths: prog.minAgeMonths,
      maxAgeMonths: prog.maxAgeMonths,
      shortPromise: prog.shortPromise,
      summary: prog.summary,
      typicalSessionExperiences: prog.typicalSessionExperiences,
      skillsSupported: prog.skillsSupported,
      practicalNotes: prog.practicalNotes,
      confirmationStatus: prog.confirmationStatus,
      confirmationNote: prog.confirmationNote,
      featuredPillars: prog.featuredPillars,
      curriculumFocus: prog.curriculumFocus,
      suggestedSessionLabels: prog.suggestedSessionLabels,
      spaceSlug: prog.spaceSlug,
      ...(imgId
        ? {
            image: {
              _type: "image",
              asset: { _type: "reference", _ref: imgId },
            },
          }
        : {}),
      imageAlt: prog.imageAlt,
      imageType: prog.imageType,
      faqs: prog.faqs,
      status: "published",
      order: prog.order,
      seo: prog.seo,
    });
  }

  for (const space of seedFacilitySpaces) {
    const imgId = await uploadPublicImage(space.imageUrl);
    await client.createOrReplace({
      _id: space.id,
      _type: "facilitySpace",
      name: space.name,
      slug: { _type: "slug", current: space.slug },
      zone: space.zone,
      summary: space.summary,
      learningPurpose: space.learningPurpose,
      highlights: space.highlights,
      assetType: space.assetType,
      visualisationLabel: space.visualisationLabel,
      ...(imgId
        ? {
            image: {
              _type: "image",
              asset: { _type: "reference", _ref: imgId },
            },
          }
        : {}),
      altText: space.altText,
      cautionNote: space.cautionNote,
      order: space.order,
    });
  }

  for (const slot of seedSessionSlots) {
    await client.createOrReplace({
      _id: slot.id,
      _type: "sessionSlot",
      label: slot.label,
      startTime: slot.startTime,
      endTime: slot.endTime,
      timeZone: slot.timeZone,
      operatingDays: slot.operatingDays,
      status: slot.status,
      statusLabel: slot.statusLabel,
      notes: slot.notes,
      order: slot.order,
    });
  }

  for (const evt of seedEvents) {
    await client.createOrReplace({
      _id: evt.id,
      _type: "event",
      title: evt.title,
      slug: { _type: "slug", current: evt.slug },
      cadenceLabel: evt.cadenceLabel,
      dateTime: evt.dateTime,
      endDateTime: evt.endDateTime,
      eventType: evt.eventType,
      audience: evt.audience,
      summary: evt.summary,
      registrationLabel: evt.registrationLabel,
      status: evt.status,
    });
  }

  for (const faq of seedFaqs) {
    await client.createOrReplace({
      _id: faq.id,
      _type: "faq",
      question: faq.question,
      answer: faq.answer,
      category: faq.category,
      confirmationStatus: faq.confirmationStatus,
      order: faq.order,
      publicationStatus: "published",
    });
  }

  for (const post of seedUpdates) {
    const coverId = await uploadPublicImage(post.coverImage);
    await client.createOrReplace({
      _id: post.id,
      _type: "updatePost",
      title: post.title,
      slug: { _type: "slug", current: post.slug },
      publishedAt: post.publishedAt,
      category: post.category,
      excerpt: post.excerpt,
      body: post.body,
      ...(coverId
        ? {
            coverImage: {
              _type: "image",
              asset: { _type: "reference", _ref: coverId },
            },
          }
        : {}),
      coverAlt: post.coverAlt,
      imageType: post.imageType,
      seo: post.seo,
    });
  }

  console.log("Sanity CMS seed completed successfully.");
}

main().catch((err) => {
  console.error("Sanity seed failed:", err);
  process.exit(1);
});
