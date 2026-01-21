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
        background: "#030712",
        surface: "#0F172A",
        primary: "#06B6D4",
        accent: "#8B5CF6",
        success: "#10B981",
        muted: "#64748B",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        glow: {
          "0%": { boxShadow: "0 0 5px #06B6D4, 0 0 10px #06B6D4" },
          "100%": { boxShadow: "0 0 10px #06B6D4, 0 0 20px #06B6D4, 0 0 30px #06B6D4" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
