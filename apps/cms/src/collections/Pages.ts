import type { CollectionConfig } from "payload";
import { canEdit, publishedOrEditor } from "../access";
import { PageBlocks } from "../blocks";

export const Pages: CollectionConfig = {
  slug: "pages",
  versions: { drafts: { autosave: { interval: 2000 } }, maxPerDoc: 30 },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "updatedAt"],
    group: "Website",
  },
  access: {
    read: publishedOrEditor,
    create: canEdit,
    update: canEdit,
    delete: canEdit,
  },
  fields: [
    { name: "title", type: "text", required: true },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: { position: "sidebar" },
    },
    {
      name: "description",
      type: "textarea",
      admin: { description: "Page summary and SEO description." },
    },
    {
      name: "layout",
      type: "blocks",
      blocks: PageBlocks,
      required: true,
      admin: {
        description: "Add sections, drag to reorder, then save or publish.",
      },
    },
    {
      name: "seo",
      type: "group",
      fields: [
        { name: "title", type: "text" },
        { name: "description", type: "textarea" },
        { name: "image", type: "upload", relationTo: "media" },
      ],
    },
  ],
};
