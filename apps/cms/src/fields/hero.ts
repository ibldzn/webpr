import type { Field } from "payload";

import { buildLinkGroup } from "./link";

export const buildHeroField = (name = "hero"): Field => {
  return {
    name,
    label: "Hero",
    type: "group",
    fields: [
      {
        name: "eyebrow",
        type: "text",
      },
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
        name: "backgroundImage",
        type: "relationship",
        relationTo: "media",
      },
      buildLinkGroup("primaryAction", "Aksi Utama"),
      buildLinkGroup("secondaryAction", "Aksi Sekunder"),
    ],
  };
};
