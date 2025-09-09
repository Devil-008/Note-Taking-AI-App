/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'fade-in-up': 'fadeInUp 0.4s ease-out both',
        'floaty': 'floaty 6s ease-in-out infinite',
        'blob': 'blob 12s ease-in-out infinite'
      },
    },
  },
  plugins: [],
}
