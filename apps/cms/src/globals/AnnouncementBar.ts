import type { GlobalConfig } from "payload";

import { canManageContent } from "../access/hasRole";
import { createGlobalAuditLog } from "../hooks/createAuditLog";
import { enforcePublishPermission } from "../hooks/enforcePublishPermission";
import { revalidateAfterGlobalChange } from "../hooks/revalidateSite";

export const AnnouncementBar: GlobalConfig = {
  slug: "announcement-bar",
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
      name: "enabled",
      type: "checkbox",
      defaultValue: false,
    },
    {
      name: "text",
      type: "text",
    },
    {
      name: "tone",
      type: "select",
      defaultValue: "info",
      options: [
        { label: "info", value: "info" },
        { label: "warning", value: "warning" },
        { label: "success", value: "success" },
      ],
    },
    {
      name: "href",
      type: "text",
    },
  ],
};
