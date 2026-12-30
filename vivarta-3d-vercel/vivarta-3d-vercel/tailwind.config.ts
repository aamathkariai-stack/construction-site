import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#070B14",
          900: "#0A0F1D",
          800: "#111726",
          700: "#1A2236",
        },
        gold: {
          400: "#D4B890",
          500: "#C5A880",
          600: "#A88B63",
        },
        stone: {
          100: "#F5F3EF",
          200: "#E8E4DC",
        },
      },
    },
  },
  plugins: [],
};
export default config;
