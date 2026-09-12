import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0a",
        surface: "#141312",
        line: "rgba(242,239,231,0.1)",
        paper: "#f2efe7",
        volt: "#f2c200",
        steel: "#8a93a6"
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"]
      },
      fontSize: {
        clamp1: "clamp(3rem, 12vw, 10rem)",
        clamp2: "clamp(2rem, 6vw, 4.5rem)",
        clamp3: "clamp(1.5rem, 3vw, 2.25rem)"
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.16, 1, 0.3, 1)"
      }
    }
  },
  plugins: []
};

export default config;
