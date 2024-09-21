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
        background: "var(--background)",
        foreground: "var(--foreground)",
        accent: "#70DE08",
        complimentary1: "#E85F8D",
        complimentary2: "#FF8F69",
      },
      fontFamily: {
        supreme: ["var(--font-supreme)", "sans-serif"],
        clash: ["var(--font-clash-grotesk)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
