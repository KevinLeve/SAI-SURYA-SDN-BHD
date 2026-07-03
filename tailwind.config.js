/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        night: {
          950: "#05070a",
          900: "#0a0d12",
          800: "#10141b",
          700: "#181d27",
          600: "#232a38",
        },
        gold: {
          400: "#d9b872",
          500: "#c9a24e",
          600: "#a9843c",
        },
        emerald: {
          400: "#3ddc97",
          500: "#22c55e",
          600: "#16a34a",
        },
        steel: {
          200: "#c7ced9",
          300: "#a4aec0",
          400: "#7d8798",
        },
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        sans: ["'Inter'", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 60px -15px rgba(61, 220, 151, 0.35)",
        goldglow: "0 0 60px -15px rgba(201, 162, 78, 0.35)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        floaty: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        floaty: "floaty 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
