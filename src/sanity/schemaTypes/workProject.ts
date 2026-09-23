import { defineField, defineType } from "sanity"

const collections = [
  { title: "Featured", value: "featured" },
  { title: "Others", value: "others" },
  { title: "Internet things", value: "internetThings" },
] as const

export const workProject = defineType({
  name: "workProject",
  title: "Work",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Short description",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "collection",
      type: "string",
      options: { list: [...collections], layout: "radio" },
      initialValue: "others",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "featured",
      type: "boolean",
      initialValue: false,
      hidden: ({ document }) => document?.collection === "internetThings",
    }),
    defineField({
      name: "order",
      type: "number",
      description: "Lower numbers appear first.",
      initialValue: 0,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "published",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "cover",
      type: "image",
      options: { hotspot: true },
      hidden: ({ document }) => document?.collection === "internetThings",
      validation: (rule) =>
        rule.custom((value, context) => {
          const featured = Boolean(context.document?.featured) || context.document?.collection === "featured"
          if (featured && !value) return "Featured work needs a cover image"
          return true
        }),
    }),
    defineField({
      name: "coverAlt",
      title: "Cover alt text",
      type: "string",
      hidden: ({ document }) => document?.collection === "internetThings",
    }),
    defineField({
      name: "icon",
      type: "image",
      hidden: ({ document }) => document?.collection !== "internetThings",
      validation: (rule) =>
        rule.custom((value, context) => {
          if (context.document?.collection === "internetThings" && !value) {
            return "Internet things need an icon"
          }
          return true
        }),
    }),
    defineField({
      name: "href",
      title: "Link",
      type: "string",
      description: "Leave empty to use /work/[slug]. Use a full URL for live products, or #slug for a placeholder.",
    }),
    defineField({
      name: "external",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "pageLayout",
      title: "Case study page",
      type: "string",
      options: {
        list: [
          { title: "None (link only)", value: "none" },
          { title: "Shared template", value: "template" },
          { title: "Custom page in code", value: "custom" },
        ],
        layout: "radio",
      },
      initialValue: "template",
    }),
    defineField({
      name: "bodyHtml",
      title: "Case study body (HTML)",
      type: "text",
      hidden: ({ document }) => document?.collection === "internetThings" || document?.pageLayout === "none",
    }),
    defineField({
      name: "body",
      title: "Case study body",
      type: "array",
      of: [{ type: "block" }],
      hidden: ({ document }) => document?.pageLayout !== "template",
    }),
  ],
  preview: {
    select: {
      title: "title",
      collection: "collection",
      media: "cover",
      icon: "icon",
    },
    prepare({ title, collection, media, icon }) {
      const label = collections.find((item) => item.value === collection)?.title ?? collection
      return {
        title,
        subtitle: label,
        media: media ?? icon,
      }
    },
  },
  orderings: [
    {
      title: "Collection, then order",
      name: "collectionOrder",
      by: [
        { field: "collection", direction: "asc" },
        { field: "order", direction: "asc" },
      ],
    },
  ],
})
