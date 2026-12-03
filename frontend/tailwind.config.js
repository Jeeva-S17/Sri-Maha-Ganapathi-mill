/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#B8860B",
          dark: "#8B6914",
          light: "#DAA520"
        },
        accent: {
          DEFAULT: "#2E7D32",
          light: "#4CAF50"
        },
        dark: {
          DEFAULT: "#1a1a2e",
          secondary: "#16213e"
        },
        warm: "#faf8f5"
      },
      fontFamily: {
        heading: ["Playfair Display", "serif"],
        body: ["Poppins", "sans-serif"],
        tamil: ["Noto Sans Tamil", "sans-serif"]
      }
    },
  },
  plugins: [],
}

