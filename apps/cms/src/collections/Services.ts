import type { CollectionConfig } from "payload";
import { canEdit, publishedFlag } from "../access";

export const Services: CollectionConfig = {
  slug: "services",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "order"],
    group: "Content",
  },
  access: {
    read: publishedFlag,
    create: canEdit,
    update: canEdit,
    delete: canEdit,
  },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true },
    { name: "summary", type: "textarea", required: true },
    { name: "image", type: "upload", relationTo: "media" },
    { name: "imageAlt", type: "text" },
    {
      name: "page",
      type: "text",
      admin: { description: "Internal page route, e.g. /pet-travel" },
    },
    { name: "order", type: "number", defaultValue: 0 },
    { name: "published", type: "checkbox", defaultValue: true },
  ],
};
