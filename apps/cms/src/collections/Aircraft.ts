import type { CollectionConfig } from "payload";
import { canEdit, publishedFlag } from "../access";

export const Aircraft: CollectionConfig = {
  slug: "aircraft",
  admin: {
    useAsTitle: "model",
    defaultColumns: ["model", "category", "passengers", "order"],
    group: "Content",
  },
  access: {
    read: publishedFlag,
    create: canEdit,
    update: canEdit,
    delete: canEdit,
  },
  fields: [
    { name: "model", type: "text", required: true },
    { name: "category", type: "text", required: true },
    { name: "passengers", type: "text", required: true },
    { name: "range", type: "text", required: true },
    { name: "typicalUse", type: "text" },
    { name: "description", type: "textarea" },
    { name: "image", type: "upload", relationTo: "media" },
    { name: "imageAlt", type: "text" },
    { name: "order", type: "number", defaultValue: 0 },
    { name: "published", type: "checkbox", defaultValue: true },
  ],
};
