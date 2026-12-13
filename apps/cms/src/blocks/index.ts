import type { Block } from "payload";

const picture = {
  name: "image",
  type: "upload" as const,
  relationTo: "media" as const,
  required: false,
};
const link = (name: string, label: string): any[] => [
  { name: `${name}Label`, type: "text", label: `${label} label` },
  {
    name: `${name}Href`,
    type: "text",
    label: `${label} link`,
    defaultValue: "/contact",
  },
];

export const HeroBlock: Block = {
  slug: "hero",
  labels: { singular: "Hero", plural: "Hero sections" },
  fields: [
    { name: "eyebrow", type: "text" },
    { name: "heading", type: "text", required: true },
    { name: "body", type: "textarea" },
    picture,
    { name: "imageAlt", type: "text" },
    {
      name: "showCharterForm",
      type: "checkbox",
      defaultValue: false,
      label: "Show the charter enquiry form in this hero",
    },
    ...link("primary", "Primary CTA"),
  ],
};
export const IntroBlock: Block = {
  slug: "intro",
  labels: { singular: "Introduction", plural: "Introduction sections" },
  fields: [
    { name: "eyebrow", type: "text" },
    { name: "heading", type: "text", required: true },
    { name: "body", type: "textarea", required: true },
    picture,
    { name: "imageAlt", type: "text" },
    { name: "caption", type: "text" },
    { name: "body2", type: "textarea" },
    {
      name: "features",
      type: "array",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "body", type: "textarea", required: true },
      ],
    },
    ...link("link", "Text link"),
  ],
};
export const ServicesBlock: Block = {
  slug: "services",
  labels: { singular: "Service cards", plural: "Service card grids" },
  fields: [
    { name: "eyebrow", type: "text" },
    { name: "heading", type: "text", required: true },
    { name: "body", type: "textarea" },
    {
      name: "items",
      type: "relationship",
      relationTo: "services",
      hasMany: true,
      admin: {
        description: "Choose and reorder service cards for this section.",
      },
    },
  ],
};
export const DestinationsBlock: Block = {
  slug: "destinations",
  labels: { singular: "Destination rail", plural: "Destination rails" },
  fields: [
    { name: "eyebrow", type: "text" },
    { name: "heading", type: "text", required: true },
    { name: "body", type: "textarea" },
    { name: "disclaimer", type: "textarea" },
    {
      name: "items",
      type: "array",
      minRows: 1,
      fields: [
        { name: "title", type: "text", required: true },
        { name: "locations", type: "text" },
        picture,
        { name: "imageAlt", type: "text" },
      ],
    },
  ],
};
export const AircraftBlock: Block = {
  slug: "aircraft",
  labels: { singular: "Aircraft selector", plural: "Aircraft selectors" },
  fields: [
    { name: "eyebrow", type: "text" },
    { name: "heading", type: "text", required: true },
    { name: "body", type: "textarea" },
    {
      name: "items",
      type: "relationship",
      relationTo: "aircraft",
      hasMany: true,
      admin: {
        description:
          "Representative aircraft examples. Confirm technical values before publishing.",
      },
    },
  ],
};
export const CategoriesBlock: Block = {
  slug: "categories",
  labels: {
    singular: "Aircraft category strip",
    plural: "Aircraft category strips",
  },
  fields: [
    { name: "eyebrow", type: "text" },
    { name: "heading", type: "text", required: true },
    { name: "body", type: "textarea" },
    { name: "note", type: "textarea" },
    {
      name: "items",
      type: "array",
      fields: [
        { name: "category", type: "text", required: true },
        { name: "title", type: "text", required: true },
        { name: "body", type: "textarea", required: true },
      ],
    },
  ],
};
export const StepsBlock: Block = {
  slug: "steps",
  labels: { singular: "Process steps", plural: "Process step sections" },
  fields: [
    { name: "eyebrow", type: "text" },
    { name: "heading", type: "text", required: true },
    { name: "body", type: "textarea" },
    {
      name: "variant",
      type: "select",
      defaultValue: "three",
      options: [
        { label: "Three step service section", value: "three" },
        { label: "Five step home process", value: "home" },
        { label: "Two column empty-leg notes", value: "empty-legs" },
      ],
    },
    {
      name: "items",
      type: "array",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "body", type: "textarea", required: true },
      ],
    },
  ],
};
export const EmptyLegsBlock: Block = {
  slug: "emptyLegs",
  labels: {
    singular: "Empty-leg opportunities",
    plural: "Empty-leg opportunity lists",
  },
  fields: [
    { name: "eyebrow", type: "text" },
    { name: "heading", type: "text", required: true },
    { name: "body", type: "textarea" },
    {
      name: "availabilityNote",
      type: "textarea",
      defaultValue:
        "Availability and arrangements are subject to confirmation by the relevant provider.",
      admin: {
        description: "Displayed below the listings on the public website.",
      },
    },
    {
      name: "emptyStateMessage",
      type: "text",
      defaultValue:
        "There are no current opportunities for this market. Enquire about your preferred route and dates.",
    },
    {
      name: "listingRegion",
      type: "select",
      defaultValue: "India",
      options: ["India", "Europe", "All regions"],
    },
    {
      name: "variant",
      type: "select",
      defaultValue: "home",
      options: [
        { label: "Homepage preview", value: "home" },
        { label: "Full listings page", value: "full" },
      ],
    },
  ],
};
export const FAQBlock: Block = {
  slug: "faq",
  labels: { singular: "FAQ", plural: "FAQ sections" },
  fields: [
    { name: "eyebrow", type: "text" },
    { name: "heading", type: "text", required: true },
    {
      name: "items",
      type: "array",
      fields: [
        { name: "question", type: "text", required: true },
        { name: "answer", type: "textarea", required: true },
      ],
    },
  ],
};
export const ContactFormBlock: Block = {
  slug: "contactForm",
  labels: { singular: "Enquiry form", plural: "Enquiry forms" },
  fields: [
    { name: "eyebrow", type: "text" },
    { name: "heading", type: "text", defaultValue: "How can we help?" },
    { name: "body", type: "textarea" },
  ],
};
export const PrivacyContentBlock: Block = {
  slug: "privacyContent",
  labels: {
    singular: "Privacy draft content",
    plural: "Privacy draft content",
  },
  fields: [
    { name: "banner", type: "textarea", required: true },
    {
      name: "sections",
      type: "array",
      minRows: 3,
      maxRows: 3,
      fields: [
        { name: "heading", type: "text", required: true },
        { name: "body", type: "textarea", required: true },
      ],
    },
  ],
};
export const CTABlock: Block = {
  slug: "cta",
  labels: { singular: "Call to action", plural: "Call to action sections" },
  fields: [
    { name: "eyebrow", type: "text" },
    { name: "heading", type: "text", required: true },
    { name: "body", type: "textarea" },
    ...link("primary", "Primary CTA"),
    ...link("secondary", "Secondary CTA"),
  ],
};

export const PageBlocks = [
  HeroBlock,
  IntroBlock,
  ServicesBlock,
  StepsBlock,
  CategoriesBlock,
  DestinationsBlock,
  AircraftBlock,
  EmptyLegsBlock,
  FAQBlock,
  ContactFormBlock,
  PrivacyContentBlock,
  CTABlock,
];
