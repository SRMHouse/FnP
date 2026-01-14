/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'premium-green': '#064e3b', // Deep Emerald
        'premium-gold': '#d4af37',  // Metallic Gold
        'premium-cream': '#fcfbf7', // Soft Cream
        'premium-stone': '#a8a29e', // Warm Stone
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

