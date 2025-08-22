/** @type {import('tailwindcss').Config} */
  module.exports = {
    content: [
      "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          primary: '#6a11cb',
          secondary: '#2575fc',
          accent: '#ffd700',
          dark: '#1f2937',
        },
      },
    },
    plugins: [],
  }