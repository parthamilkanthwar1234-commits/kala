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
        cream: {
          DEFAULT: "#F6F0E6",
          50: "#FAF7F1",
          100: "#F6F0E6",
          200: "#ECE3D2",
        },
        surface: {
          DEFAULT: "#FBF8F2",
          warm: "#FBF8F2",
          card: "#FFFFFF",
        },
        earth: {
          DEFAULT: "#4A3728",
          dark: "#35261B",
          light: "#5E4633",
        },
        terracotta: {
          DEFAULT: "#B9613F",
          hover: "#A35334",
          light: "#F5EBE6",
          dark: "#8E462B",
        },
        sage: {
          DEFAULT: "#7C8B6F",
          light: "#F0F3EE",
          dark: "#627056",
        },
        sand: {
          DEFAULT: "#E3D8C6",
          border: "#E3D8C6",
          subtle: "#EDE6D9",
        },
        muted: {
          DEFAULT: "#7A6A5A",
          light: "#9A8A7A",
          dark: "#5A4C3E",
        },
      },
      fontFamily: {
        serif: ["var(--font-heading)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-body)", "DM Sans", "system-ui", "sans-serif"],
      },
      borderRadius: {
        craft: "8px",
        "craft-sm": "6px",
        "craft-lg": "10px",
      },
      boxShadow: {
        craft: "0 2px 8px -2px rgba(74, 55, 40, 0.06), 0 1px 3px -1px rgba(74, 55, 40, 0.04)",
        "craft-hover": "0 8px 20px -4px rgba(74, 55, 40, 0.1), 0 2px 6px -2px rgba(74, 55, 40, 0.06)",
        "craft-modal": "0 20px 40px -12px rgba(74, 55, 40, 0.18)",
      },
      animation: {
        "fade-in": "fadeIn 0.4s ease-out forwards",
        "slide-up": "slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(12px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
