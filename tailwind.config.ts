import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#FBF7F1",
        surface: "#FFFDF8",
        panel: "#EFE6DE",
        cyan: "#5B7CFA",
        violet: "#5B2F21"
      },
      fontFamily: {
        sans: ["Inter", "Segoe UI", "Arial", "sans-serif"],
        display: ["Space Grotesk", "Inter", "Segoe UI", "sans-serif"]
      },
      boxShadow: {
        glow: "0 18px 48px rgba(91, 124, 250, 0.22)",
        violet: "0 22px 70px rgba(91, 47, 33, 0.22)"
      }
    }
  },
  plugins: []
};

export default config;
