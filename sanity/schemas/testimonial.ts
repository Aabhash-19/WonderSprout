import { defineField, defineType } from "sanity";

export const testimonialType = defineType({
  name: "testimonial",
  title: "Parent Testimonial",
  type: "document",
  fields: [
    defineField({
      name: "quote",
      title: "Parent Quote",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "parentDisplayName",
      title: "Approved Parent Display Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "permissionConfirmed",
      title: "Written Parent Attribution Permission Verified",
      description: "Must be enabled only with documented parent consent.",
      type: "boolean",
      initialValue: false,
      validation: (Rule) =>
        Rule.custom((val) =>
          val === true ? true : "Testimonials require explicit parent permission."
        ),
    }),
    defineField({
      name: "date",
      title: "Date",
      type: "date",
    }),
    defineField({
      name: "publicationStatus",
      title: "Publication Status",
      type: "string",
      options: { list: ["draft", "published"] },
      initialValue: "draft",
    }),
  ],
});
