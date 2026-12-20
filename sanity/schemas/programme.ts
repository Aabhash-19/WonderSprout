import { defineField, defineType } from "sanity";

export const programmeType = defineType({
  name: "programme",
  title: "Programme",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Programme Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "ageLabel",
      title: "Age Label",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "minAgeMonths",
      title: "Min Age (Months)",
      type: "number",
      validation: (Rule) => Rule.required().min(12),
    }),
    defineField({
      name: "maxAgeMonths",
      title: "Max Age (Months)",
      type: "number",
      validation: (Rule) => Rule.required().max(84),
    }),
    defineField({
      name: "shortPromise",
      title: "Short Promise",
      type: "text",
      rows: 2,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "typicalSessionExperiences",
      title: "Typical Session Experiences",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "skillsSupported",
      title: "Skills & Capacities Supported",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "practicalNotes",
      title: "Practical Notes",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "confirmationStatus",
      title: "Activity Confirmation Status",
      type: "string",
      options: {
        list: [
          { title: "Pending Owner Confirmation", value: "pending-owner-confirmation" },
          { title: "Confirmed", value: "confirmed" },
        ],
      },
      initialValue: "pending-owner-confirmation",
    }),
    defineField({
      name: "confirmationNote",
      title: "Confirmation Note",
      type: "string",
    }),
    defineField({
      name: "featuredPillars",
      title: "Featured Learning Pillars",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "curriculumFocus",
      title: "Curriculum Strand Focus",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "suggestedSessionLabels",
      title: "Suggested Session Windows",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "spaceSlug",
      title: "Primary Space Anchor",
      type: "string",
    }),
    defineField({
      name: "image",
      title: "Programme Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "imageAlt",
      title: "Image Alt Text",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "imageType",
      title: "Asset Type",
      type: "string",
      options: {
        list: ["design-render", "real-photo", "illustration"],
      },
      initialValue: "design-render",
    }),
    defineField({
      name: "faqs",
      title: "Programme FAQs",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "question", type: "string", title: "Question" },
            { name: "answer", type: "text", title: "Answer" },
          ],
        },
      ],
    }),
    defineField({
      name: "status",
      title: "Publication Status",
      type: "string",
      options: { list: ["draft", "published", "archived"] },
      initialValue: "published",
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seoFields",
    }),
  ],
});
