import { defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "brandName",
      title: "Brand Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "studioDescriptor",
      title: "Studio Descriptor",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "showRegisteredSymbol",
      title: "Display Registered Symbol (®)",
      description: "Enable only after legal trademark confirmation.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "positioningLine",
      title: "Positioning Line",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "ageRangeLabel",
      title: "Age Range Label",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "tagline",
      title: "Primary Tagline",
      type: "string",
    }),
    defineField({
      name: "secondaryTagline",
      title: "Secondary Tagline",
      type: "string",
    }),
    defineField({
      name: "primaryCtaLabel",
      title: "Primary CTA Label",
      type: "string",
      initialValue: "Enquire Now",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "secondaryCtaLabel",
      title: "Secondary CTA Label",
      type: "string",
      initialValue: "Explore Programmes",
    }),
    defineField({
      name: "locationCity",
      title: "City",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "locationState",
      title: "State / Country",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "addressDraft",
      title: "Studio Address",
      type: "text",
      rows: 2,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "addressConfirmed",
      title: "Final Address Confirmed by Owner",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "mapsUrl",
      title: "Verified Google Maps URL",
      type: "url",
    }),
    defineField({
      name: "phone",
      title: "Verified Studio Phone",
      type: "string",
    }),
    defineField({
      name: "whatsappNumber",
      title: "Verified WhatsApp Business Number",
      type: "string",
    }),
    defineField({
      name: "email",
      title: "Verified Studio Email",
      type: "string",
      validation: (Rule) => Rule.email(),
    }),
    defineField({
      name: "businessHoursNote",
      title: "Business Hours / Session Note",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "admissionsStatusNote",
      title: "Admissions Status Notice",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "socialLinks",
      title: "Verified Social Links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "platform", type: "string", title: "Platform" },
            { name: "label", type: "string", title: "Label" },
            { name: "url", type: "url", title: "URL" },
          ],
        },
      ],
    }),
    defineField({
      name: "copyrightOwner",
      title: "Copyright Owner",
      type: "string",
    }),
  ],
});
