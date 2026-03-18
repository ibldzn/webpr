import type { CollectionConfig } from "payload";

import { LEAD_TYPES } from "@bank-dptaspen/shared";

import { adminSubmissionRead, allowInternalFormCreate } from "../access/submissionAccess";

export const LeadSubmissions: CollectionConfig = {
  slug: "lead-submissions",
  admin: {
    useAsTitle: "fullName",
    group: "Operasional",
    defaultColumns: ["fullName", "leadType", "phone", "status", "createdAt"],
  },
  access: {
    read: adminSubmissionRead,
    create: allowInternalFormCreate,
    update: adminSubmissionRead,
    delete: adminSubmissionRead,
  },
  fields: [
    {
      name: "fullName",
      type: "text",
      required: true,
    },
    {
      name: "email",
      type: "email",
    },
    {
      name: "phone",
      type: "text",
      required: true,
    },
    {
      name: "leadType",
      type: "select",
      required: true,
      options: LEAD_TYPES.map((value) => ({
        label: value,
        value,
      })),
    },
    {
      name: "city",
      type: "text",
    },
    {
      name: "jobTitle",
      type: "text",
    },
    {
      name: "amount",
      type: "number",
    },
    {
      name: "productSlug",
      type: "text",
    },
    {
      name: "message",
      type: "textarea",
    },
    {
      name: "sourcePath",
      type: "text",
    },
    {
      name: "metadata",
      type: "json",
    },
    {
      name: "status",
      type: "select",
      defaultValue: "new",
      options: [
        { label: "new", value: "new" },
        { label: "reviewed", value: "reviewed" },
        { label: "closed", value: "closed" },
      ],
    },
  ],
};
