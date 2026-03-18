import type { CollectionConfig } from "payload";

import { adminSubmissionRead, allowInternalFormCreate } from "../access/submissionAccess";

export const WBSSubmissions: CollectionConfig = {
  slug: "wbs-submissions",
  admin: {
    useAsTitle: "reportedPersonName",
    group: "Operasional",
    defaultColumns: ["incidentType", "reportedPersonName", "status", "createdAt"],
  },
  access: {
    read: adminSubmissionRead,
    create: allowInternalFormCreate,
    update: adminSubmissionRead,
    delete: adminSubmissionRead,
  },
  upload: {
    staticDir: "media/wbs",
  },
  fields: [
    {
      name: "fullName",
      type: "text",
    },
    {
      name: "email",
      type: "email",
    },
    {
      name: "phone",
      type: "text",
    },
    {
      name: "incidentType",
      type: "text",
      required: true,
    },
    {
      name: "reportedPersonName",
      type: "text",
    },
    {
      name: "reportedPersonRole",
      type: "text",
    },
    {
      name: "incidentDate",
      type: "date",
    },
    {
      name: "incidentLocation",
      type: "text",
    },
    {
      name: "incidentValue",
      type: "number",
    },
    {
      name: "chronology",
      type: "textarea",
      required: true,
    },
    {
      name: "sourcePath",
      type: "text",
    },
    {
      name: "status",
      type: "select",
      defaultValue: "new",
      options: [
        { label: "new", value: "new" },
        { label: "investigating", value: "investigating" },
        { label: "closed", value: "closed" },
      ],
    },
    {
      name: "reviewerNotes",
      type: "textarea",
    },
  ],
};
