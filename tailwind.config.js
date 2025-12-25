/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#689B8A', // Sage Green
          yellow: '#F9CB99', // Warm Peach
          dark: '#102C57',   // Deep Forest/Navy
          card: '#1a3a4f',   // Raised Surface
          cream: '#F0F4F8'   // Main Text
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}