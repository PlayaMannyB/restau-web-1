import tailwindcssAnimate from "tailwindcss-animate";

/** Tailwind config: content paths, theme (colors, fonts, backgrounds, shadows), tailwindcss-animate for Radix open/close. */
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
    "./data/**/*.{js,ts,jsx,tsx}",
    "./types/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "15px",
    },
    screens: {
      sm: "640px",
      md: "768px",
      lg: "960px",
      xl: "1200px",
    },
    colors: {
      body: "#F4F6F9",
      cream: "#F8FAFC",
      white: "#FFFFFF",
      green: { DEFAULT: "#157A6E", hover: "#0F5E55" },
      black: { DEFAULT: "#131A26", heavy: "#0C111A" },
      grey: "#5A6577",
      orange: {
        DEFAULT: "#B8620B",
        hover: "#9A5006",
        light: "#F2A138",
      },
      outline: "#E2E6EC",
      pink: "#DC2626",
    },
    extend: {
      fontFamily: {
        lora: ["var(--font-lora)", "Lora", "serif"],
        poppins: ["var(--font-poppins)", "Poppins", "sans-serif"],
      },
      backgroundImage: {
        hero: "linear-gradient(180deg, #0C111A 0%, #101723 55%, #131A26 100%)",
        menu: "linear-gradient(180deg, #131A26 0%, #131A26 85%, #0C111A 100%)",
        reservation: "url(/reservation/bg.png)",
        footer: "linear-gradient(180deg, #0C111A 0%, #111827 100%)",
      },
      boxShadow: {
        primary: "40px 4px 40px 0px rgba(68, 68, 68, 0.25)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};
