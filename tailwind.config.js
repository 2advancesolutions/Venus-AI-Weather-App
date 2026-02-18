/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1B4B8F',
          dark: '#0F2D5A',
        },
        accent: {
          DEFAULT: '#2447D4',
          light: '#EEF3F9',
        },
        text: {
          primary: '#2D2D2D',
          secondary: '#6B6B6B',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
