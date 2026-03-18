import type { CollectionConfig } from "payload";

import { LEAD_TYPES, REPORT_TYPES } from "@bank-dptaspen/shared";

import { canManageContent, canPublishContent } from "../access/hasRole";
import { publicRead } from "../access/publicRead";
import { buildHeroField } from "../fields/hero";
import { pageBlocks } from "../fields/pageBlocks";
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

export const Pages: CollectionConfig = {
  slug: "pages",
  admin: {
    useAsTitle: "title",
    group: "Konten Publik",
    defaultColumns: ["title", "fullPath", "pageType", "_status", "updatedAt"],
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
      name: "pageType",
      type: "select",
      required: true,
      defaultValue: "generic",
      options: [
        "generic",
        "company",
        "governance",
        "report",
        "contact",
        "career",
        "lead-form",
        "wbs",
      ].map((value) => ({
        label: value,
        value,
      })),
    },
    {
      name: "excerpt",
      type: "textarea",
    },
    buildHeroField(),
    {
      name: "body",
      type: "richText",
    },
    {
      name: "layout",
      label: "Page Builder",
      type: "blocks",
      blocks: pageBlocks,
    },
    {
      name: "attachments",
      type: "relationship",
      relationTo: "download-files",
      hasMany: true,
    },
    {
      name: "reportType",
      type: "select",
      options: REPORT_TYPES.map((value) => ({
        label: value,
        value,
      })),
    },
    {
      name: "leadFormType",
      type: "select",
      options: LEAD_TYPES.map((value) => ({
        label: value,
        value,
      })),
    },
    {
      name: "externalEmbedUrl",
      type: "text",
    },
    {
      name: "relatedOffices",
      type: "relationship",
      relationTo: "offices",
      hasMany: true,
    },
    {
      name: "relatedExecutives",
      type: "relationship",
      relationTo: "executives",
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
