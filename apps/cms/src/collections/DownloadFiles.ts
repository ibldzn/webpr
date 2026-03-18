import type { CollectionConfig } from "payload";

import { canManageContent, canPublishContent } from "../access/hasRole";
import { publicRead } from "../access/publicRead";
import {
  createCollectionAuditLog,
  createCollectionDeleteAuditLog,
} from "../hooks/createAuditLog";
import { enforcePublishPermission } from "../hooks/enforcePublishPermission";
import {
  revalidateAfterCollectionChange,
  revalidateAfterCollectionDelete,
} from "../hooks/revalidateSite";

export const DownloadFiles: CollectionConfig = {
  slug: "download-files",
  admin: {
    useAsTitle: "title",
    group: "Dokumen Publik",
    defaultColumns: ["title", "category", "publishedAt", "_status"],
  },
  access: {
    read: publicRead,
    create: canManageContent,
    update: canManageContent,
    delete: canPublishContent,
  },
  upload: {
    staticDir: "media/downloads",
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
      name: "description",
      type: "textarea",
    },
    {
      name: "category",
      type: "text",
    },
    {
      name: "publishedAt",
      type: "date",
    },
    {
      name: "externalSourceUrl",
      type: "text",
    },
  ],
};
