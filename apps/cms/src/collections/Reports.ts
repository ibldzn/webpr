import type { CollectionConfig } from "payload";

import { REPORT_TYPES } from "@bank-dptaspen/shared";

import { canManageContent, canPublishContent } from "../access/hasRole";
import { publicRead } from "../access/publicRead";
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

export const Reports: CollectionConfig = {
  slug: "reports",
  admin: {
    useAsTitle: "title",
    group: "Dokumen Publik",
    defaultColumns: ["title", "type", "publishedAt", "_status", "updatedAt"],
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
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
    },
    {
      name: "type",
      type: "select",
      required: true,
      options: REPORT_TYPES.map((value) => ({
        label: value,
        value,
      })),
    },
    {
      name: "summary",
      type: "textarea",
    },
    {
      name: "publishedAt",
      type: "date",
      required: true,
    },
    {
      name: "periodLabel",
      type: "text",
    },
    {
      name: "file",
      type: "relationship",
      relationTo: "download-files",
      required: true,
    },
    {
      name: "thumbnail",
      type: "relationship",
      relationTo: "media",
    },
    {
      name: "relatedPage",
      type: "relationship",
      relationTo: "pages",
    },
    buildSeoField(),
  ],
};
