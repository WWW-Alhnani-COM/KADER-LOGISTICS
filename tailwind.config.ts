import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        kader: {
          navy: "#10243A",
          blue: "#183B5B",
          yellow: "#F5B82E",
          paper: "#F5F7FA",
          ink: "#172333",
        },
      },
      fontFamily: {
        arabic: ["var(--font-arabic)", "Tahoma", "sans-serif"],
        english: ["var(--font-english)", "Arial", "sans-serif"],
      },
      boxShadow: {
        "navy-soft": "0 18px 50px rgba(16, 36, 58, 0.10)",
      },
    },
  },
  plugins: [],
};

export default config;
