import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#040711",
        navy: {
          950: "#050914",
          900: "#080e1d",
          850: "#0b1326",
          800: "#0f1a33",
          700: "#172545",
        },
        electric: {
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
        },
        cyanGlow: "#38bdf8",
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.125rem",
      },
      boxShadow: {
        "electric-sm": "0 0 0 1px rgba(56, 189, 248, 0.2), 0 8px 24px -12px rgba(37, 99, 235, 0.45)",
        "electric-md": "0 0 0 1px rgba(56, 189, 248, 0.3), 0 18px 40px -16px rgba(37, 99, 235, 0.42)",
        glass: "0 12px 32px -18px rgba(2, 6, 23, 0.85)",
      },
      keyframes: {
        "grid-drift": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -10px, 0)" },
        },
        "pulse-slow": {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "0.9" },
        },
      },
      animation: {
        "grid-drift": "grid-drift 12s ease-in-out infinite",
        "pulse-slow": "pulse-slow 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;