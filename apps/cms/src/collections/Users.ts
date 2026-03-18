import type { CollectionConfig } from "payload";

import { USER_ROLES } from "@bank-dptaspen/shared";

import { hasRole } from "../access/hasRole";

export const Users: CollectionConfig = {
  slug: "users",
  admin: {
    useAsTitle: "email",
    group: "Sistem",
    defaultColumns: ["email", "name", "role", "updatedAt"],
  },
  auth: true,
  access: {
    read: ({ req }) => Boolean(req.user),
    create: hasRole(["super-admin"]),
    update: hasRole(["super-admin"]),
    delete: hasRole(["super-admin"]),
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "editor",
      options: USER_ROLES.map((role) => ({
        label: role,
        value: role,
      })),
    },
  ],
};
