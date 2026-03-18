import type { Field } from "payload";

export const buildLinkGroup = (name: string, label: string): Field => {
  return {
    name,
    label,
    type: "group",
    fields: [
      {
        name: "label",
        type: "text",
        required: true,
      },
      {
        name: "href",
        label: "URL / Path",
        type: "text",
        required: true,
      },
      {
        name: "description",
        type: "textarea",
      },
      {
        name: "external",
        type: "checkbox",
        defaultValue: false,
      },
    ],
  };
};
