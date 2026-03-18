import type { GlobalConfig } from "payload";

import { canManageContent } from "../access/hasRole";
import { createGlobalAuditLog } from "../hooks/createAuditLog";
import { enforcePublishPermission } from "../hooks/enforcePublishPermission";
import { revalidateAfterGlobalChange } from "../hooks/revalidateSite";

export const SeoDefaults: GlobalConfig = {
  slug: "seo-defaults",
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
      name: "titleSuffix",
      type: "text",
      defaultValue: " | Bank DP Taspen",
    },
    {
      name: "defaultDescription",
      type: "textarea",
    },
    {
      name: "defaultOgImage",
      type: "relationship",
      relationTo: "media",
    },
    {
      name: "organizationName",
      type: "text",
      required: true,
    },
    {
      name: "legalName",
      type: "text",
      required: true,
    },
    {
      name: "organizationType",
      type: "text",
      defaultValue: "FinancialService",
    },
  ],
};
