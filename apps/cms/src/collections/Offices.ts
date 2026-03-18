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

export const Offices: CollectionConfig = {
  slug: "offices",
  admin: {
    useAsTitle: "name",
    group: "Konten Publik",
    defaultColumns: ["name", "city", "province", "_status", "updatedAt"],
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
      name: "officeType",
      type: "select",
      defaultValue: "cabang",
      options: [
        { label: "Kantor Pusat", value: "pusat" },
        { label: "Kantor Cabang", value: "cabang" },
        { label: "Kantor Kas", value: "kas" },
        { label: "Service Point", value: "service-point" },
      ],
    },
    {
      name: "isHeadOffice",
      type: "checkbox",
      defaultValue: false,
    },
    {
      name: "address",
      type: "textarea",
      required: true,
    },
    {
      name: "city",
      type: "text",
      required: true,
    },
    {
      name: "province",
      type: "text",
      required: true,
    },
    {
      name: "postalCode",
      type: "text",
    },
    {
      name: "email",
      type: "email",
    },
    {
      name: "phone",
      type: "text",
    },
    {
      name: "mapUrl",
      type: "text",
    },
    {
      name: "latitude",
      type: "number",
    },
    {
      name: "longitude",
      type: "number",
    },
    {
      name: "sortOrder",
      type: "number",
      defaultValue: 0,
    },
  ],
};
