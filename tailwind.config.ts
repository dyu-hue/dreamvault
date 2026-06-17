import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#182018",
        mist: "#f5f7f2",
        moss: "#44614a",
        dawn: "#d9784f",
        skyglass: "#d9e9ee"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(24, 32, 24, 0.08)"
      }
    },
  },
  plugins: [],
};

export default config;
