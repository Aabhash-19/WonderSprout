import { defineField, defineType } from "sanity";

export const sessionSlotType = defineType({
  name: "sessionSlot",
  title: "Session Slot",
  type: "document",
  fields: [
    defineField({
      name: "label",
      title: "Window Label (e.g. 9:30 AM - 11:30 AM)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "startTime",
      title: "Start Time (24h HH:mm)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "endTime",
      title: "End Time (24h HH:mm)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "timeZone",
      title: "Time Zone",
      type: "string",
      initialValue: "IST",
    }),
    defineField({
      name: "operatingDays",
      title: "Confirmed Operating Days",
      type: "string",
      initialValue: "Pending studio confirmation",
    }),
    defineField({
      name: "programmeRefs",
      title: "Eligible Programmes",
      type: "array",
      of: [{ type: "reference", to: [{ type: "programme" }] }],
    }),
    defineField({
      name: "status",
      title: "Availability Status",
      type: "string",
      options: {
        list: [
          { title: "Pending Confirmation", value: "pending-confirmation" },
          { title: "Available", value: "available" },
          { title: "Limited", value: "limited" },
          { title: "Waitlist", value: "waitlist" },
          { title: "Not Currently Offered", value: "not-currently-offered" },
        ],
      },
      initialValue: "pending-confirmation",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "statusLabel",
      title: "Display Status Label",
      type: "string",
      initialValue: "Pending confirmation",
    }),
    defineField({
      name: "validityStart",
      title: "Effective From",
      type: "datetime",
    }),
    defineField({
      name: "validityEnd",
      title: "Effective Until",
      type: "datetime",
    }),
    defineField({
      name: "notes",
      title: "Notes for Parents",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "order",
      title: "Order",
      type: "number",
    }),
  ],
});
