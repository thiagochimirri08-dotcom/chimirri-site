import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#1e1b4b", // indigo profundo — nav, footer, hero
          blue: "#312e81", // indigo médio
          indigo: "#312e81",
          gold: "#fbbf24", // âmbar — cor de destaque / CTA
          amber: "#fbbf24",
          bg: "#faf9f5", // creme — fundo das seções
          ink: "#0f172a", // texto escuro
          muted: "#64748b",
        },
      },
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 25s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
