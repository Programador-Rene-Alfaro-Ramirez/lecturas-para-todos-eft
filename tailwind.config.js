/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          gold: '#DFB863',
          goldDark: '#C9A04A',
          navy: '#232B5C',
          navyDark: '#181E42',
          gray: '#636363',
          light: '#F7F7F7',
        },
      },
    },
  },
  plugins: [],
};