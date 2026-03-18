import type { CollectionConfig } from "payload";

import { canPublishContent } from "../access/hasRole";
import { publicRead } from "../access/publicRead";
import {
  createCollectionAuditLog,
  createCollectionDeleteAuditLog,
} from "../hooks/createAuditLog";
import {
  revalidateAfterCollectionChange,
  revalidateAfterCollectionDelete,
} from "../hooks/revalidateSite";

export const Redirects: CollectionConfig = {
  slug: "redirects",
  admin: {
    useAsTitle: "from",
    group: "Sistem",
    defaultColumns: ["from", "to", "permanent", "updatedAt"],
  },
  access: {
    read: publicRead,
    create: canPublishContent,
    update: canPublishContent,
    delete: canPublishContent,
  },
  hooks: {
    afterChange: [createCollectionAuditLog, revalidateAfterCollectionChange],
    afterDelete: [createCollectionDeleteAuditLog, revalidateAfterCollectionDelete],
  },
  fields: [
    {
      name: "from",
      type: "text",
      required: true,
      unique: true,
    },
    {
      name: "to",
      type: "text",
      required: true,
    },
    {
      name: "permanent",
      type: "checkbox",
      defaultValue: true,
    },
  ],
};
