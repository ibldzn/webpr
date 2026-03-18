import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "../../packages/shared/src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#123B6D",
          royal: "#1E5A93",
          gold: "#C9972B",
          sand: "#F4EFE4",
          ink: "#102134",
          mist: "#D7E1EC",
        },
      },
      boxShadow: {
        soft: "0 18px 60px rgba(16, 33, 52, 0.08)",
      },
      fontFamily: {
        sans: [
          "Manrope",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        serif: [
          "Source Serif 4",
          "ui-serif",
          "Georgia",
          "serif",
        ],
      },
      maxWidth: {
        content: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
