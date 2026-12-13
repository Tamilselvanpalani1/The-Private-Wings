import type { CollectionConfig } from "payload";
import { isAdmin, isAdminField } from "../access";

export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: { useAsTitle: "email", defaultColumns: ["email", "role"] },
  access: {
    admin: ({ req }) => Boolean(req.user),
    create: isAdmin,
    read: ({ req }) =>
      req.user
        ? req.user.role === "admin"
          ? true
          : { id: { equals: req.user.id } }
        : false,
    update: ({ req }) =>
      req.user?.role === "admin"
        ? true
        : req.user
          ? { id: { equals: req.user.id } }
          : false,
    delete: isAdmin,
  },
  fields: [
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "admin",
      options: [
        { label: "Administrator", value: "admin" },
        { label: "Editor", value: "editor" },
      ],
      access: { update: isAdminField },
    },
  ],
};
