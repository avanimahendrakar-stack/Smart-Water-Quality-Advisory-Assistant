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
        forest: {
          50: "#f4f8ef",
          100: "#e6efda",
          200: "#cfe0b7",
          300: "#afca8a",
          400: "#8bb05f",
          500: "#6f9546",
          600: "#56763a",
          700: "#425b2f",
          800: "#374a29",
          900: "#2f3f25"
        },
        sand: "#f6efdf",
        amberleaf: "#c18a39"
      },
      boxShadow: {
        glow: "0 20px 60px rgba(38, 61, 28, 0.18)"
      },
      backgroundImage: {
        herb: "radial-gradient(circle at top left, rgba(193,138,57,0.22), transparent 28%), radial-gradient(circle at top right, rgba(111,149,70,0.18), transparent 30%), linear-gradient(180deg, #fcf7ec 0%, #efe3c5 100%)"
      }
    }
  },
  plugins: []
};

export default config;
