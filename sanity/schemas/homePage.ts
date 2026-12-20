import { defineField, defineType } from "sanity";

export const homePageType = defineType({
  name: "homePage",
  title: "Home Page",
  type: "document",
  fields: [
    defineField({
      name: "heroHeadline",
      title: "Hero Headline",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "heroSupportingLine",
      title: "Hero Supporting Line",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "heroBadge",
      title: "Hero Context Badge",
      type: "string",
    }),
    defineField({
      name: "heroImage",
      title: "Hero Image (Desktop)",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "heroMobileImage",
      title: "Hero Image (Mobile Crop)",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "heroImageAlt",
      title: "Hero Image Alt Text",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "heroVisualisationCaption",
      title: "Hero Visualisation Caption",
      type: "string",
    }),
    defineField({
      name: "trustItems",
      title: "Trust Strip Items",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "label", type: "string", title: "Label" },
            { name: "detail", type: "string", title: "Detail" },
          ],
        },
      ],
    }),
    defineField({
      name: "wayTitle",
      title: "WonderSprout Way Heading",
      type: "string",
    }),
    defineField({
      name: "wayLead",
      title: "WonderSprout Way Lead",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "wayBody",
      title: "WonderSprout Way Body",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "whyChooseItems",
      title: "Why Parents Choose WonderSprout",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "title", type: "string", title: "Title" },
            { name: "description", type: "text", title: "Description" },
            {
              name: "accent",
              type: "string",
              options: {
                list: ["sunshine", "leaf", "plum", "sky", "forest"],
              },
            },
          ],
        },
      ],
    }),
    defineField({
      name: "parentPartnershipTitle",
      title: "Parent Partnership Title",
      type: "string",
    }),
    defineField({
      name: "parentPartnershipSummary",
      title: "Parent Partnership Summary",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "parentWorkshopCadenceNote",
      title: "Parent Workshop Cadence Note",
      type: "string",
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seoFields",
    }),
  ],
});
