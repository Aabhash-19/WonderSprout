import { defineField, defineType } from "sanity";

export const learningPillarType = defineType({
  name: "learningPillar",
  title: "Learning Pillar",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Pillar Name",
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
      name: "shortLabel",
      title: "Short Label (e.g. Discover • Investigate • Inquire)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "inPractice",
      title: "In Studio Practice",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "iconKey",
      title: "Icon Key",
      type: "string",
      options: {
        list: ["explore", "move", "create", "think", "connect", "include"],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "accentToken",
      title: "Accent Colour Token",
      type: "string",
      options: {
        list: ["leaf", "sky", "plum", "sunshine", "forest", "rose"],
      },
      initialValue: "leaf",
    }),
    defineField({
      name: "order",
      title: "Order",
      type: "number",
      validation: (Rule) => Rule.required(),
    }),
  ],
});
