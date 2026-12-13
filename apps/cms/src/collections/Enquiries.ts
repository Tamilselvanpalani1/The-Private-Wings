import type { CollectionConfig } from "payload";
import { isAdmin } from "../access";
import { notifyEnquiryTeam } from "../utilities/enquiryNotifications";

export const Enquiries: CollectionConfig = {
  slug: "enquiries",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "service", "departure", "createdAt"],
    group: "Operations",
  },
  access: {
    create: () => true,
    read: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  hooks: {
    afterChange: [
      async ({ doc, operation, req }) => {
        if (operation === "create") await notifyEnquiryTeam(req.payload, doc);
        return doc;
      },
    ],
  },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "email", type: "email", required: true },
    { name: "phone", type: "text", required: true },
    { name: "company", type: "text" },
    {
      name: "service",
      type: "select",
      required: true,
      options: [
        "Private Jet Charter",
        "Empty Leg",
        "Air Ambulance",
        "Pet Travel",
        "Yacht Charter",
        "Ground Transportation",
        "Other Concierge Services",
        "VIP Concierge",
        "Other",
      ],
    },
    {
      name: "tripType",
      type: "select",
      options: ["One way", "Round trip", "Multi city"],
    },
    { name: "departure", type: "text" },
    { name: "destination", type: "text" },
    { name: "departureDate", type: "date" },
    { name: "returnDate", type: "date" },
    { name: "passengers", type: "number" },
    { name: "aircraftPreference", type: "text" },
    { name: "requirements", type: "textarea" },
    { name: "privateFlyingExperience", type: "text" },
    {
      name: "status",
      type: "select",
      defaultValue: "new",
      options: ["new", "reviewing", "responded", "closed"],
    },
  ],
};
