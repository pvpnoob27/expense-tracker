/** @type {import('tailwindcss').Config} */
export default {
  // Use selector strategy for dark mode (Tailwind 3.4.1+) to ensure it binds to the .dark class
  darkMode: 'selector',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
