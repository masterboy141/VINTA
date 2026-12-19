import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#080a12",
        panel: "#101421",
        line: "#222a3b",
        violet: "#8b7cff",
        cyan: "#6ed8df",
      },
      boxShadow: {
        glow: "0 0 60px rgba(139, 124, 255, 0.16)",
      },
    },
  },
  plugins: [],
};

export default config;
