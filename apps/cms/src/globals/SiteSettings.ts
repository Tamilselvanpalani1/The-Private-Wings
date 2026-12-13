import type { GlobalConfig } from "payload";
import { canEdit } from "../access";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Site settings",
  access: { read: () => true, update: canEdit },
  fields: [
    { name: "tagline", type: "text", defaultValue: "Where time meets luxury." },
    { name: "businessEmail", type: "email" },
    { name: "businessPhone", type: "text" },
    {
      name: "whatsappNumber",
      type: "text",
      admin: {
        description:
          "International format, digits only; configured number is required before launch.",
      },
    },
    {
      name: "navigation",
      type: "array",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "href", type: "text", required: true },
      ],
    },
    {
      name: "footerNote",
      type: "textarea",
      defaultValue:
        "Independent advisory. All arrangements subject to provider confirmation.",
    },
  ],
};
