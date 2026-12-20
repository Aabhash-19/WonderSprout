import { defineField, defineType } from "sanity";

export const facilitySpaceType = defineType({
  name: "facilitySpace",
  title: "Facility Space",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Space Name",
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
      name: "zone",
      title: "Zone Category",
      type: "string",
      options: {
        list: ["Arrival & Outdoor", "Active Play", "Learning & Sensory"],
      },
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
      name: "learningPurpose",
      title: "Learning Purpose",
      type: "text",
      rows: 2,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "highlights",
      title: "Key Features",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "assetType",
      title: "Asset Type",
      description: "Must remain design-render until verified real studio photography replaces visualisations.",
      type: "string",
      options: {
        list: [
          { title: "Design Render / Visualisation", value: "design-render" },
          { title: "Real Studio Photo", value: "real-photo" },
          { title: "Illustration", value: "illustration" },
        ],
      },
      initialValue: "design-render",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "visualisationLabel",
      title: "Caption / Visualisation Label",
      type: "string",
      initialValue: "Interior design visualisation",
    }),
    defineField({
      name: "image",
      title: "Space Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "altText",
      title: "Contextual Alt Text",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "cautionNote",
      title: "Optional Disclaimer / Caution Note",
      type: "string",
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      validation: (Rule) => Rule.required(),
    }),
  ],
});
