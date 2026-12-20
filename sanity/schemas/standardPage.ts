import { defineField, defineType } from "sanity";

export const standardPageType = defineType({
  name: "standardPage",
  title: "Standard Page",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Page Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "intro",
      title: "Introduction",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "heroMedia",
      title: "Hero Media",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "blocks",
      title: "Structured Content Blocks",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seoFields",
    }),
  ],
});
