/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {      fontFamily: {
        spicy: ['"Spicy Rice"', 'cursive'], // nombre personalizado
      },},
  },
  plugins: [],
};

