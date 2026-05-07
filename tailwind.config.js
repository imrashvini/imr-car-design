/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: '#E8001D',
        dark: '#0A0A0A',
      },
      fontFamily: {
        heading: ['"Bebas Neue"', 'cursive'],
        body: ['"Manrope"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
