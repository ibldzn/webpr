import type { GlobalConfig } from "payload";

import { canManageContent } from "../access/hasRole";
import { buildHeroField } from "../fields/hero";
import { buildSeoField } from "../fields/seo";
import { createGlobalAuditLog } from "../hooks/createAuditLog";
import { enforcePublishPermission } from "../hooks/enforcePublishPermission";
import { revalidateAfterGlobalChange } from "../hooks/revalidateSite";

export const Homepage: GlobalConfig = {
  slug: "homepage",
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
    buildHeroField(),
    {
      name: "quickLinks",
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
    {
      name: "featuredCategories",
      type: "relationship",
      relationTo: "product-categories",
      hasMany: true,
    },
    {
      name: "featuredNews",
      type: "relationship",
      relationTo: "news",
      hasMany: true,
    },
    {
      name: "trustStatement",
      type: "group",
      fields: [
        {
          name: "title",
          type: "text",
          required: true,
        },
        {
          name: "description",
          type: "textarea",
          required: true,
        },
        {
          name: "image",
          type: "relationship",
          relationTo: "media",
        },
      ],
    },
    {
      name: "serviceBanner",
      type: "group",
      fields: [
        {
          name: "title",
          type: "text",
        },
        {
          name: "image",
          type: "relationship",
          relationTo: "media",
        },
      ],
    },
    buildSeoField(),
  ],
};
