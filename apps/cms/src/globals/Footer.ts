import type { GlobalConfig } from "payload";

import { canManageContent } from "../access/hasRole";
import { createGlobalAuditLog } from "../hooks/createAuditLog";
import { enforcePublishPermission } from "../hooks/enforcePublishPermission";
import { revalidateAfterGlobalChange } from "../hooks/revalidateSite";

export const Footer: GlobalConfig = {
  slug: "footer",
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
      name: "aboutText",
      type: "textarea",
    },
    {
      name: "columns",
      type: "array",
      fields: [
        {
          name: "title",
          type: "text",
          required: true,
        },
        {
          name: "links",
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
      ],
    },
    {
      name: "badges",
      type: "array",
      fields: [
        {
          name: "label",
          type: "text",
          required: true,
        },
        {
          name: "description",
          type: "text",
        },
        {
          name: "image",
          type: "relationship",
          relationTo: "media",
        },
      ],
    },
    {
      name: "legalText",
      type: "textarea",
    },
  ],
};
