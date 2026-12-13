import type { CollectionConfig } from "payload";
import { canEdit } from "../access";

export const Media: CollectionConfig = {
  slug: "media",
  upload: {
    mimeTypes: ["image/*"],
    imageSizes: [
      { name: "card", width: 900, height: 620, fit: "cover" },
      { name: "hero", width: 2000, height: 1200, fit: "cover" },
    ],
  },
  access: {
    read: () => true,
    create: canEdit,
    update: canEdit,
    delete: canEdit,
  },
  fields: [{ name: "alt", type: "text", required: true }],
};
