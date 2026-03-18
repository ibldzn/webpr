import type { GlobalConfig } from "payload";

import { canManageContent } from "../access/hasRole";
import { createGlobalAuditLog } from "../hooks/createAuditLog";
import { enforcePublishPermission } from "../hooks/enforcePublishPermission";
import { revalidateAfterGlobalChange } from "../hooks/revalidateSite";

export const ContactSettings: GlobalConfig = {
  slug: "contact-settings",
  admin: {
    group: "Pengaturan Situs",
  },
  access: {
    read: () => true,
    update: canManageContent,
  },
  versions: {
    drafts: true,
  },
  hooks: {
    beforeChange: [enforcePublishPermission],
    afterChange: [createGlobalAuditLog, revalidateAfterGlobalChange],
  },
  fields: [
    {
      name: "headOfficeLabel",
      type: "text",
      required: true,
    },
    {
      name: "headOfficeAddress",
      type: "textarea",
      required: true,
    },
    {
      name: "corporateEmail",
      type: "email",
      required: true,
    },
    {
      name: "corporatePhone",
      type: "text",
      required: true,
    },
    {
      name: "callCenter",
      type: "text",
    },
    {
      name: "whatsappNumber",
      type: "text",
    },
    {
      name: "mapEmbedUrl",
      type: "text",
    },
    {
      name: "serviceHours",
      type: "text",
    },
  ],
};
