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
        electric: {
          DEFAULT: "#00dcff",
          dim: "#00a3c4",
        },
      },
      fontFamily: {
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          "monospace",
        ],
      },
      boxShadow: {
        "glow-electric":
          "0 0 24px -4px rgba(0, 220, 255, 0.35), 0 0 8px -2px rgba(0, 220, 255, 0.2)",
      },
    },
  },
  plugins: [],
};

export default config;
