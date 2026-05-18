import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        moss: {
          dark: "#3F4F44",
          mid: "#556B5D",
          soft: "#738A79",
        },
        cream: "#F6F3EE",
        beige: "#E8E1D7",
        "soft-text": "#5B5B5B",
        coffee: {
          text: "#2E2A26",
          brown: "#6E5845",
        },
        accent: "#B7A28A",
      },
      fontFamily: {
        serif: ["Playfair Display", "serif"],
        sans: ["Plus Jakarta Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
