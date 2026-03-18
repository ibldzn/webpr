import type { CollectionConfig } from "payload";

import { canAdministrate } from "../access/hasRole";

export const AuditLogs: CollectionConfig = {
  slug: "audit-logs",
  admin: {
    useAsTitle: "documentSlug",
    group: "Sistem",
    defaultColumns: ["collection", "operation", "documentSlug", "createdAt"],
  },
  access: {
    read: canAdministrate,
    create: () => false,
    update: () => false,
    delete: () => false,
  },
  fields: [
    {
      name: "collection",
      type: "text",
      required: true,
    },
    {
      name: "operation",
      type: "select",
      required: true,
      options: [
        { label: "create", value: "create" },
        { label: "update", value: "update" },
        { label: "delete", value: "delete" },
      ],
    },
    {
      name: "documentId",
      type: "text",
    },
    {
      name: "documentSlug",
      type: "text",
    },
    {
      name: "actor",
      type: "group",
      fields: [
        {
          name: "id",
          type: "text",
        },
        {
          name: "email",
          type: "text",
        },
        {
          name: "role",
          type: "text",
        },
      ],
    },
    {
      name: "beforeData",
      type: "json",
    },
    {
      name: "afterData",
      type: "json",
    },
  ],
};
