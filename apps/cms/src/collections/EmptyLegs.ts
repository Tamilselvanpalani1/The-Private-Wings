import type { CollectionConfig } from "payload";
import { canEdit, confirmedEmptyLeg } from "../access";

export const EmptyLegs: CollectionConfig = {
  slug: "empty-legs",
  admin: {
    useAsTitle: "routeLabel",
    defaultColumns: ["routeLabel", "region", "departureDate", "status"],
    group: "Listings",
  },
  access: {
    read: confirmedEmptyLeg,
    create: canEdit,
    update: canEdit,
    delete: canEdit,
  },
  fields: [
    { name: "routeLabel", type: "text", required: true },
    {
      name: "region",
      type: "select",
      required: true,
      options: ["India", "Europe"],
    },
    { name: "from", type: "text", required: true },
    { name: "fromCode", type: "text" },
    { name: "to", type: "text", required: true },
    { name: "toCode", type: "text" },
    { name: "departureDate", type: "date", required: true },
    { name: "departureTime", type: "text" },
    { name: "aircraft", type: "text", required: true },
    { name: "passengers", type: "number", required: true },
    {
      name: "indicativePrice",
      type: "text",
      admin: {
        description:
          "Label as indicative unless confirmed by the operating provider.",
      },
    },
    { name: "image", type: "upload", relationTo: "media" },
    {
      name: "status",
      type: "select",
      defaultValue: "draft",
      options: [
        { label: "Draft", value: "draft" },
        { label: "Available to enquire", value: "available" },
        { label: "Withdrawn", value: "withdrawn" },
      ],
    },
    {
      name: "availabilityConfirmedAt",
      type: "date",
      admin: {
        description:
          "Record provider confirmation; update or withdraw promptly.",
      },
    },
    {
      name: "isIllustrative",
      type: "checkbox",
      defaultValue: true,
      admin: {
        description:
          "For mock/test routes. Illustrative records are never displayed as live opportunities.",
      },
    },
  ],
};
