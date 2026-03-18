import type { Field } from "payload";

export const buildPathFields = (): Field[] => {
  return [
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      admin: {
        description: "Identifier internal / slug ringkas.",
      },
    },
    {
      name: "fullPath",
      label: "Public Path",
      type: "text",
      required: true,
      unique: true,
      admin: {
        description: "Gunakan path publik lengkap, diawali garis miring. Contoh: /sekilas-tentang/.",
      },
    },
    {
      name: "legacySourceUrl",
      type: "text",
      admin: {
        description: "URL sumber website vendor untuk kebutuhan audit migrasi.",
      },
    },
  ];
};
