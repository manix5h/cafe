/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        chai: {
          50:  "#FDF6EC",
          100: "#F5E6CC",
          200: "#F0C98A",
          300: "#E09040",
          400: "#C47B30",
          500: "#A5631E",
          600: "#8B5210",
          700: "#6B3D08",
          800: "#4A2A04",
          900: "#2C1A0E",
        },
        smoke: "#3D2B1A",
        leaf: "#4A6741",
      },
      fontFamily: {
        playfair: ["Playfair Display", "serif"],
        dm: ["DM Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
