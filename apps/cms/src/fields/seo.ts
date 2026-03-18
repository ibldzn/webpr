import type { Field } from "payload";

export const buildSeoField = (name = "seo"): Field => {
  return {
    name,
    label: "SEO",
    type: "group",
    fields: [
      {
        name: "title",
        label: "Meta Title",
        type: "text",
        maxLength: 70,
      },
      {
        name: "description",
        label: "Meta Description",
        type: "textarea",
        maxLength: 160,
      },
      {
        name: "canonicalUrl",
        type: "text",
      },
      {
        name: "keywords",
        type: "array",
        labels: {
          singular: "Keyword",
          plural: "Keywords",
        },
        fields: [
          {
            name: "value",
            type: "text",
            required: true,
          },
        ],
      },
      {
        name: "noIndex",
        type: "checkbox",
        defaultValue: false,
      },
      {
        name: "ogImage",
        type: "relationship",
        relationTo: "media",
      },
    ],
  };
};
