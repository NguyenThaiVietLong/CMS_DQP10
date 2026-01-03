import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Primary colors
        primary: {
          DEFAULT: "#546a2f",
          dark: "#3d4e22",
          light: "#6b8a3a",
        },
        // Secondary colors
        secondary: {
          DEFAULT: "#ffb300",
          dark: "#e6a200",
          light: "#ffc733",
        },
        // Light mode
        "background-light": "#f3f4f6",
        "surface-light": "#ffffff",
        // Dark mode
        "background-dark": "#111827",
        "surface-dark": "#1f2937",
      },
      fontFamily: {
        display: ["Inter", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.5rem", // 8px
      },
      spacing: {
        // Additional spacing if needed
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/typography"),
  ],
};

export default config;
