import type { Block } from "payload";

export const richTextSection: Block = {
  slug: "rich-text",
  labels: {
    singular: "Rich Text",
    plural: "Rich Text",
  },
  fields: [
    {
      name: "title",
      type: "text",
    },
    {
      name: "content",
      type: "richText",
      required: true,
    },
  ],
};

export const featureCardGrid: Block = {
  slug: "card-grid",
  labels: {
    singular: "Grid Kartu",
    plural: "Grid Kartu",
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "description",
      type: "textarea",
    },
    {
      name: "items",
      type: "array",
      minRows: 1,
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
          name: "href",
          type: "text",
        },
        {
          name: "image",
          type: "relationship",
          relationTo: "media",
        },
      ],
    },
  ],
};

export const downloadList: Block = {
  slug: "download-list",
  labels: {
    singular: "Daftar Unduhan",
    plural: "Daftar Unduhan",
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "description",
      type: "textarea",
    },
    {
      name: "items",
      type: "relationship",
      relationTo: "download-files",
      hasMany: true,
    },
  ],
};

export const officeList: Block = {
  slug: "office-list",
  labels: {
    singular: "Daftar Kantor",
    plural: "Daftar Kantor",
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "description",
      type: "textarea",
    },
    {
      name: "items",
      type: "relationship",
      relationTo: "offices",
      hasMany: true,
    },
  ],
};

export const leadershipList: Block = {
  slug: "leadership",
  labels: {
    singular: "Pengurus",
    plural: "Pengurus",
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "description",
      type: "textarea",
    },
    {
      name: "items",
      type: "relationship",
      relationTo: "executives",
      hasMany: true,
    },
  ],
};

export const pageBlocks = [
  richTextSection,
  featureCardGrid,
  downloadList,
  officeList,
  leadershipList,
];
