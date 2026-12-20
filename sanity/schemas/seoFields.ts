import { defineField, defineType } from "sanity";

export const seoFieldsType = defineType({
  name: "seoFields",
  title: "SEO Metadata",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "SEO Title",
      type: "string",
      validation: (Rule) => Rule.required().max(70),
    }),
    defineField({
      name: "description",
      title: "Meta Description",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required().max(165),
    }),
  ],
});
