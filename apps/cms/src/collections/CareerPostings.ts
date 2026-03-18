import type { CollectionConfig } from "payload";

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

export const CareerPostings: CollectionConfig = {
  slug: "career-postings",
  admin: {
    useAsTitle: "title",
    group: "Konten Publik",
    defaultColumns: ["title", "location", "publishedAt", "_status"],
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
      name: "location",
      type: "text",
      required: true,
    },
    {
      name: "department",
      type: "text",
    },
    {
      name: "employmentType",
      type: "text",
    },
    {
      name: "summary",
      type: "textarea",
    },
    {
      name: "body",
      type: "richText",
      required: true,
    },
    {
      name: "publishedAt",
      type: "date",
      required: true,
    },
    {
      name: "closeAt",
      type: "date",
    },
    {
      name: "externalApplyUrl",
      type: "text",
    },
    {
      name: "isActive",
      type: "checkbox",
      defaultValue: true,
    },
    buildSeoField(),
  ],
};
