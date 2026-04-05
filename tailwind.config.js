/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0A0A0A",
        surface: "#141414",
        border: "#222222",
        accent: "#C8A96E",
        "accent-2": "#8B1A1A",
        primary: "#F0EDE8",
        muted: "#888888",
      },
      fontFamily: {
        display: ["Cormorant Garamond", "serif"],
        nav: ["Barlow Condensed", "sans-serif"],
        body: ["DM Sans", "sans-serif"],
      },
      animation: {
        ticker: "ticker 25s linear infinite",
        "fade-up": "fadeUp 0.6s ease forwards",
      },
      keyframes: {
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
