import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        rose: {
          50: "#fdf2f5",
          100: "#fce7ec",
          150: "#fbdde5",
          200: "#f9c9d6",
          300: "#f4a3ba",
          400: "#ec7a9b",
          500: "#e0567e",
          600: "#c93d63",
          700: "#a52d4d",
        },
        ink: "#2b2226",
      },
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        script: ["Petit Formal Script", "cursive"],
        sans: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 2px 10px rgba(224, 86, 126, 0.08)",
      },
    },
  },
  plugins: [],
};
export default config;
