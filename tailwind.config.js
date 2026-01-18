/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6B21A8',
          dark: '#581C87',
          light: '#7C3AED'
        }
      },
      fontFamily: {
        arabic: ['Cairo', 'sans-serif']
      }
    },
  },
  plugins: [],
}