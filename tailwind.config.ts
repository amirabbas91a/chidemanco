import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      screens: {
        xs: "420px",
        "3xl": "1720px",
      },
      transitionDuration: {
        400: "400ms",
        450: "450ms",
        600: "600ms",
        800: "800ms",
        900: "900ms",
      },
      fontFamily: {
        sans: ["var(--font-vazir)", "Vazirmatn", "Tahoma", "system-ui", "sans-serif"],
        display: ["var(--font-vazir)", "Vazirmatn", "Tahoma", "sans-serif"],
      },
      colors: {
        ink: {
          950: "#05070d",
          900: "#0a0e18",
          850: "#0f1523",
          800: "#141b2d",
          700: "#1d2740",
          600: "#2a3654",
        },
        gold: {
          50: "#fdf8ec",
          100: "#f9edcd",
          200: "#f2da9c",
          300: "#e9c169",
          400: "#e0aa43",
          500: "#d1912b",
          600: "#b47222",
          700: "#90551f",
          800: "#764520",
          900: "#63391e",
        },
        brand: {
          50: "#eef6ff",
          100: "#d9ecff",
          200: "#bcdeff",
          300: "#8ec9ff",
          400: "#59a9ff",
          500: "#3386fc",
          600: "#1d67f1",
          700: "#1651de",
          800: "#1844b4",
          900: "#1a3d8e",
        },
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      backdropBlur: {
        xs: "2px",
        "4xl": "72px",
      },
      boxShadow: {
        glass: "0 8px 32px -8px rgba(2, 6, 23, 0.45), inset 0 1px 0 0 rgba(255,255,255,0.10)",
        "glass-lg": "0 24px 64px -16px rgba(2, 6, 23, 0.55), inset 0 1px 0 0 rgba(255,255,255,0.14)",
        glow: "0 0 0 1px rgba(224,170,67,0.35), 0 12px 40px -12px rgba(224,170,67,0.35)",
        "inner-light": "inset 0 1px 0 0 rgba(255,255,255,0.12)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(2deg)" },
        },
        "aurora-move": {
          "0%,100%": { transform: "translate3d(0,0,0) scale(1)" },
          "33%": { transform: "translate3d(6%,-8%,0) scale(1.12)" },
          "66%": { transform: "translate3d(-7%,5%,0) scale(0.94)" },
        },
        shimmer: {
          "100%": { transform: "translateX(-200%)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(50%)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "fade-up": "fade-up .7s cubic-bezier(.16,1,.3,1) both",
        float: "float 9s ease-in-out infinite",
        aurora: "aurora-move 22s ease-in-out infinite",
        shimmer: "shimmer 2.4s linear infinite",
        marquee: "marquee 32s linear infinite",
        "spin-slow": "spin-slow 14s linear infinite",
      },
      transitionTimingFunction: {
        luxe: "cubic-bezier(.16,1,.3,1)",
      },
    },
  },
  plugins: [],
};

export default config;
