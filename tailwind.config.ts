import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#f1efe7",
        muted: "#9b9a94",
        "soft-white": "#0d0d0c",
        lilac: "#191918",
        violet: "#d8e36f",
        "violet-dark": "#eef59b",
        panel: "#171716",
        "panel-soft": "#20201f",
        line: "#31312f",
      },
      boxShadow: {
        soft: "0 20px 60px rgba(0, 0, 0, 0.22)",
        lift: "0 28px 80px rgba(0, 0, 0, 0.34)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Inter", "system-ui", "sans-serif"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
