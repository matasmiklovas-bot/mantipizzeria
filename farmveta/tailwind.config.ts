import type { Config } from "tailwindcss";

// Spalvos ir dydžiai sutampa su CSS kintamaisiais app/globals.css
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1f1b17",
        orange: { DEFAULT: "#f48120", ink: "#b4570b" },
        amber: "#fcb813",
        alt: { DEFAULT: "#f7f4ef", 2: "#f0ebe3" },
        line: "#e9e3d9",
        muted: "#6a645b",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        head: ["var(--font-inter-tight)", "var(--font-inter)", "sans-serif"],
      },
      borderRadius: { DEFAULT: "4px" },
    },
  },
  plugins: [],
};

export default config;
