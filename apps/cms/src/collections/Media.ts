import type { CollectionConfig } from "payload";

import { canManageContent } from "../access/hasRole";
import { publicRead } from "../access/publicRead";

export const Media: CollectionConfig = {
  slug: "media",
  admin: {
    useAsTitle: "alt",
    group: "Media",
    defaultColumns: ["filename", "alt", "updatedAt"],
  },
  access: {
    read: publicRead,
    create: canManageContent,
    update: canManageContent,
    delete: canManageContent,
  },
  upload: {
    staticDir: "media/library",
    mimeTypes: ["image/*"],
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
    },
    {
      name: "caption",
      type: "textarea",
    },
  ],
};
