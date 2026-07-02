import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Token system: exactly two "colors" —
        // Ink (near-black, the mark of a seal/signature) and Brass (the accent).
        // White/black act only as the neutral canvas that flips between modes.
        ink: {
          DEFAULT: "#111013",
          50: "#f5f5f4",
          100: "#e7e6e4",
          400: "#6b6a6f",
          700: "#2a292d",
          900: "#1F2937",
        },
        brass: {
          DEFAULT: "#dc2626",
          50: "#fef2f2",
          200: "#fca5a5",
          400: "#dc2626",
          600: "#991b1b",
          800: "#7f1d1d",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      keyframes: {
        fadeSlow: {
          "0%": { opacity: "0" },
          "8%": { opacity: "1" },
          "33%": { opacity: "1" },
          "41%": { opacity: "0" },
          "100%": { opacity: "0" },
        },
        seal: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-clients": {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-slow": "fadeSlow 18s infinite",
        "seal-spin": "seal 40s linear infinite",
        "marquee": "marquee 8s linear infinite",
        "marquee-clients": "marquee-clients 30s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
