/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: "#4B1D3F",
          light: "#6B2E5A",
          dark: "#33142B",
        },
        nude: {
          DEFAULT: "#E8D9C1",
          light: "#F3EADC",
        },
        rose: {
          DEFAULT: "#D8A7B1",
          light: "#E7C4CB",
        },
        ink: "#1B1B1B",
        cream: "#FAF7F2",
      },
      fontFamily: {
        logo: ["Cinzel", "serif"],
        display: ["Cormorant Garamond", "serif"],
        body: ["Montserrat", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(75, 29, 63, 0.25)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
