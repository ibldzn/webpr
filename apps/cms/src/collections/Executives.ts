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

export const Executives: CollectionConfig = {
  slug: "executives",
  admin: {
    useAsTitle: "name",
    group: "Konten Publik",
    defaultColumns: ["name", "role", "_status", "updatedAt"],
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
      name: "name",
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
      name: "role",
      type: "text",
      required: true,
    },
    {
      name: "tenure",
      type: "text",
    },
    {
      name: "photo",
      type: "relationship",
      relationTo: "media",
    },
    {
      name: "biography",
      type: "richText",
      required: true,
    },
    {
      name: "sortOrder",
      type: "number",
      defaultValue: 0,
    },
  ],
};
