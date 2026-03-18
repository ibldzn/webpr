import type { CollectionConfig } from "payload";

import { canManageContent, canPublishContent } from "../access/hasRole";
import { publicRead } from "../access/publicRead";
import { buildLinkGroup } from "../fields/link";
import { buildPathFields } from "../fields/path";
import { buildSeoField } from "../fields/seo";
import {
  createCollectionAuditLog,
  createCollectionDeleteAuditLog,
} from "../hooks/createAuditLog";
import { enforcePublishPermission } from "../hooks/enforcePublishPermission";
import {
  revalidateAfterCollectionChange,
  revalidateAfterCollectionDelete,
} from "../hooks/revalidateSite";

export const ProductsServices: CollectionConfig = {
  slug: "products-services",
  admin: {
    useAsTitle: "title",
    group: "Konten Publik",
    defaultColumns: ["title", "fullPath", "category", "_status", "updatedAt"],
  },
  access: {
    read: publicRead,
    create: canManageContent,
    update: canManageContent,
    delete: canPublishContent,
  },
  versions: {
    drafts: true,
  },
  hooks: {
    beforeChange: [enforcePublishPermission],
    afterChange: [createCollectionAuditLog, revalidateAfterCollectionChange],
    afterDelete: [createCollectionDeleteAuditLog, revalidateAfterCollectionDelete],
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    ...buildPathFields(),
    {
      name: "category",
      type: "relationship",
      relationTo: "product-categories",
      required: true,
    },
    {
      name: "summary",
      type: "textarea",
      required: true,
    },
    {
      name: "featuredImage",
      type: "relationship",
      relationTo: "media",
    },
    {
      name: "body",
      type: "richText",
    },
    {
      name: "benefits",
      type: "array",
      fields: [
        {
          name: "value",
          type: "text",
          required: true,
        },
      ],
    },
    {
      name: "requirements",
      type: "array",
      fields: [
        {
          name: "value",
          type: "text",
          required: true,
        },
      ],
    },
    {
      name: "procedures",
      type: "array",
      fields: [
        {
          name: "value",
          type: "text",
          required: true,
        },
      ],
    },
    {
      name: "calculator",
      type: "group",
      fields: [
        {
          name: "enabled",
          type: "checkbox",
          defaultValue: false,
        },
        {
          name: "title",
          type: "text",
        },
        {
          name: "description",
          type: "textarea",
        },
        {
          name: "amountLabel",
          type: "text",
        },
        {
          name: "amountPlaceholder",
          type: "text",
        },
        {
          name: "termLabel",
          type: "text",
        },
        {
          name: "options",
          type: "array",
          fields: [
            {
              name: "label",
              type: "text",
              required: true,
            },
            {
              name: "value",
              type: "text",
              required: true,
            },
            {
              name: "interestRate",
              type: "number",
            },
          ],
        },
      ],
    },
    buildLinkGroup("callToAction", "Call To Action"),
    {
      name: "brochures",
      type: "relationship",
      relationTo: "brochure-items",
      hasMany: true,
    },
    {
      name: "downloads",
      type: "relationship",
      relationTo: "download-files",
      hasMany: true,
    },
    {
      name: "sortOrder",
      type: "number",
      defaultValue: 0,
    },
    buildSeoField(),
  ],
};
