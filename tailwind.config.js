const { fontFamily } = require("tailwindcss/defaultTheme");
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#3B6EF8",
          light: "#EEF2FF",
          dark: "#2952D9",
        },
        navy: "#0D1B2A",
        "navy-light": "#1C2F45",
        muted: "#6B7A99",
        card: {
          dark: "#1a1f2e",
        },
      },
      fontFamily: {
        sans: ["Inter", ...fontFamily.sans],
        serif: ["Inter", ...fontFamily.sans],
      },
      borderRadius: {
        blob: "60% 40% 50% 50% / 50% 50% 40% 60%",
      },
      animation: {
        "waving-hand": "wave 2s linear infinite",
        "fade-up": "fadeUp 0.6s ease-out both",
        "fade-in": "fadeIn 0.5s ease-out both",
        blob: "blobMove 8s ease-in-out infinite",
      },
      keyframes: {
        wave: {
          "0%": { transform: "rotate(0deg)" },
          "10%": { transform: "rotate(14deg)" },
          "20%": { transform: "rotate(-8deg)" },
          "30%": { transform: "rotate(14deg)" },
          "40%": { transform: "rotate(-4deg)" },
          "50%": { transform: "rotate(10deg)" },
          "60%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(0deg)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        blobMove: {
          "0%, 100%": { borderRadius: "60% 40% 50% 50% / 50% 50% 40% 60%" },
          "33%": { borderRadius: "50% 50% 60% 40% / 40% 60% 50% 50%" },
          "66%": { borderRadius: "40% 60% 40% 60% / 60% 40% 60% 40%" },
        },
      },
    },
  },
  plugins: [],
};
