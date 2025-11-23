/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        space: { 900: '#0B0E17', 800: '#15192B', 700: '#2A2F45' },
        neon: { cyan: '#00F0FF', purple: '#BC13FE', pink: '#F09' },
      },
      // Agar animations aur keyframes use ho rahe hain, yahan add kar do
    },
  },
  plugins: [],
}
