import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: { maroon: "#671C2B", gold: "#C9A45C", ivory: "#FFF9F0", mehendi: "#315B43", turmeric: "#E5A925", midnight: "#111B35", blush: "#D99898" },
      fontFamily: { display: ["var(--font-cormorant)", "serif"], body: ["var(--font-manrope)", "sans-serif"], devanagari: ["var(--font-marathi)", "serif"] },
      boxShadow: { glow: "0 18px 60px rgba(31, 8, 14, .25)", gold: "0 12px 35px rgba(201,164,92,.28)" },
      animation: { drift: "drift 12s ease-in-out infinite", shimmer: "shimmer 4s linear infinite" },
      keyframes: { drift: { "0%,100%": { transform: "translate3d(0,0,0) rotate(0)" }, "50%": { transform: "translate3d(18px,-25px,0) rotate(14deg)" } }, shimmer: { "0%": { backgroundPosition: "200% 0" }, "100%": { backgroundPosition: "-200% 0" } } }
    }
  },
  plugins: []
} satisfies Config;
