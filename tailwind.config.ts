import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      colors: {
        brand: {
          orange: "#FF6B35",
          purple: "#7C3AED",
        },
        surface: {
          base: "#080c14",
          card: "#111827",
          elevated: "#1f2937",
          overlay: "rgba(8,12,20,0.8)",
        },
      },
      animation: {
        wave: "wave 0.5s ease-in-out infinite alternate",
      },
      keyframes: {
        wave: {
          from: { transform: "scaleY(0.4)" },
          to: { transform: "scaleY(1)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
