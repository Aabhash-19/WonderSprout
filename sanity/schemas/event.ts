import { defineField, defineType } from "sanity";

export const eventType = defineType({
  name: "event",
  title: "Parent Session / Event",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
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
      name: "cadenceLabel",
      title: "Schedule / Cadence Label",
      type: "string",
    }),
    defineField({
      name: "dateTime",
      title: "Start Date & Time",
      type: "datetime",
    }),
    defineField({
      name: "endDateTime",
      title: "End Date & Time (events past this date hide automatically)",
      type: "datetime",
    }),
    defineField({
      name: "eventType",
      title: "Event Type",
      type: "string",
      options: {
        list: ["Parent Workshop", "Studio Update", "Open Visit"],
      },
      initialValue: "Parent Workshop",
    }),
    defineField({
      name: "audience",
      title: "Intended Audience",
      type: "string",
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "registrationLabel",
      title: "Registration CTA Label",
      type: "string",
      initialValue: "Enquire Now",
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: ["pending-confirmation", "upcoming", "open", "archived"],
      },
      initialValue: "pending-confirmation",
    }),
  ],
});
