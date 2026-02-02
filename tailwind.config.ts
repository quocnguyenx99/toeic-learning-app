import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        kawaii: {
          bg: "#FFF9F9", // Creamy White
          text: "#4A4A4A", // Soft Black
          primary: "#FFB7B2", // Pastel Pink
          secondary: "#B5EAD7", // Pastel Mint
          accent: "#C7CEEA", // Pastel Purple
          warning: "#FFDAC1", // Pastel Orange
          error: "#FF9AA2", // Pastel Red
          success: "#E2F0CB", // Pastel Green
        },
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      animation: {
        "bounce-slow": "bounce 3s infinite",
        wiggle: "wiggle 1s ease-in-out infinite",
      },
      keyframes: {
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
