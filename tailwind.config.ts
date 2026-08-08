import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#080505",
          900: "#0f0909",
          800: "#1a0d0d",
          700: "#2a1212",
        },
        crimson: {
          900: "#4a0808",
          700: "#7a0f0f",
          500: "#b01a1a",
          400: "#c72828",
          300: "#d94040",
        },
        cream: {
          50: "#faf7f4",
          100: "#f5f0eb",
          200: "#e8e0d8",
          400: "#c4b8ad",
          600: "#8a7d73",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      keyframes: {
        floatDrop: {
          "0%, 100%": { transform: "translateY(0px) rotate(-2deg)" },
          "50%": { transform: "translateY(-18px) rotate(2deg)" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.8)", opacity: "0.8" },
          "70%": { transform: "scale(2.2)", opacity: "0" },
          "100%": { transform: "scale(2.2)", opacity: "0" },
        },
        fadeInUp: {
          from: { opacity: "0", transform: "translateY(32px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 12px 2px rgba(178, 24, 24, 0.3)" },
          "50%": { boxShadow: "0 0 28px 8px rgba(178, 24, 24, 0.6)" },
        },
        particleDrift: {
          "0%": { transform: "translate(0, 0) scale(1)", opacity: "0.6" },
          "50%": { transform: "translate(var(--tx), var(--ty)) scale(1.3)", opacity: "1" },
          "100%": { transform: "translate(0, 0) scale(1)", opacity: "0.6" },
        },
        networkPulse: {
          "0%, 100%": { opacity: "0.15" },
          "50%": { opacity: "0.5" },
        },
      },
      animation: {
        float: "floatDrop 6s ease-in-out infinite",
        "fade-up": "fadeInUp 0.9s ease forwards",
        glow: "glowPulse 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
