import type { GlobalConfig } from "payload";

import { canManageContent } from "../access/hasRole";
import { buildSeoField } from "../fields/seo";
import { createGlobalAuditLog } from "../hooks/createAuditLog";
import { enforcePublishPermission } from "../hooks/enforcePublishPermission";
import { revalidateAfterGlobalChange } from "../hooks/revalidateSite";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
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
      name: "siteName",
      type: "text",
      required: true,
    },
    {
      name: "siteTagline",
      type: "text",
    },
    {
      name: "legalName",
      type: "text",
      required: true,
    },
    {
      name: "logo",
      type: "relationship",
      relationTo: "media",
    },
    {
      name: "logoMark",
      type: "relationship",
      relationTo: "media",
    },
    {
      name: "favicon",
      type: "relationship",
      relationTo: "media",
    },
    {
      name: "corporateAddress",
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
      name: "socialLinks",
      type: "array",
      fields: [
        {
          name: "label",
          type: "text",
          required: true,
        },
        {
          name: "href",
          type: "text",
          required: true,
        },
      ],
    },
    buildSeoField("defaultSeo"),
  ],
};
