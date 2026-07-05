import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FAF6F1",
        surface: "#FFFFFF",
        burgundy: {
          DEFAULT: "#6E1013",
          dark: "#520B0E",
          night: "#2A0A0B",
        },
        pulse: "#C1272D",
        ink: {
          DEFAULT: "#2A1A1A",
          muted: "#8A7070",
        },
      },
      fontFamily: {
        heading: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-figtree)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "hero-mobile": ["clamp(2.75rem, 12vw, 4rem)", { lineHeight: "0.95" }],
        "hero": ["clamp(3.5rem, 7vw, 6.25rem)", { lineHeight: "0.92" }],
      },
      boxShadow: {
        warm: "0_16px_50px_-12px_rgba(110,16,19,0.12)",
        "warm-lg": "0 24px 70px -18px rgba(110,16,19,0.22)",
      },
      borderRadius: {
        "2.5xl": "1.25rem",
      },
      keyframes: {
        "pulse-ring": {
          "0%": { transform: "scale(1)", opacity: "0.45" },
          "100%": { transform: "scale(1.5)", opacity: "0" },
        },
      },
      animation: {
        "pulse-ring": "pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      transitionTimingFunction: {
        "boutique": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
