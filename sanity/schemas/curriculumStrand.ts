import { defineField, defineType } from "sanity";

export const curriculumStrandType = defineType({
  name: "curriculumStrand",
  title: "Curriculum Strand",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Strand Name",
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
      name: "descriptor",
      title: "Descriptor",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "activities",
      title: "Representative Activities",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "ageApplicability",
      title: "Age Applicability",
      type: "string",
    }),
    defineField({
      name: "iconKey",
      title: "Icon Key",
      type: "string",
      options: { list: ["language", "numeracy"] },
    }),
    defineField({
      name: "order",
      title: "Order",
      type: "number",
    }),
  ],
});
