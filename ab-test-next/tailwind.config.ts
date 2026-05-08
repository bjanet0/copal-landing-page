import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#141A2B",
        gold: "#F0C200",
        softwhite: "#CFCFCF",
      },
      fontFamily: {
        serif: ["var(--font-playfair)"],
        sans: ["var(--font-inter)"],
        display: ["var(--font-cormorant)"],
        body: ["var(--font-manrope)"],
      },
      maxWidth: {
        site: "1200px",
      },
      boxShadow: {
        glow: "0 24px 80px rgba(0, 0, 0, 0.42)",
      },
      backgroundImage: {
        "hero-noise":
          "radial-gradient(circle at 20% 20%, rgba(240,194,0,0.12), transparent 28%), radial-gradient(circle at 78% 18%, rgba(255,255,255,0.08), transparent 22%), radial-gradient(circle at 55% 70%, rgba(240,194,0,0.09), transparent 32%), linear-gradient(135deg, rgba(20,26,43,0.96), rgba(10,14,22,0.98))",
      },
    },
  },
  plugins: [],
};

export default config;
