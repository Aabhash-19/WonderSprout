import { defineField, defineType } from "sanity";

export const faqType = defineType({
  name: "faq",
  title: "FAQ Item",
  type: "document",
  fields: [
    defineField({
      name: "question",
      title: "Question",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "answer",
      title: "Answer",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          "Admissions & Visits",
          "Programmes & Routine",
          "Parent Partnership & Privacy",
        ],
      },
      initialValue: "Admissions & Visits",
    }),
    defineField({
      name: "confirmationStatus",
      title: "Studio Confirmation Status",
      type: "string",
      options: {
        list: ["confirmed", "pending-owner-confirmation"],
      },
      initialValue: "pending-owner-confirmation",
    }),
    defineField({
      name: "order",
      title: "Order",
      type: "number",
    }),
    defineField({
      name: "publicationStatus",
      title: "Publication Status",
      type: "string",
      options: { list: ["draft", "published"] },
      initialValue: "published",
    }),
  ],
});
