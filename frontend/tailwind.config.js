/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#002f6c',
          dark: '#001a3d',
          light: '#1a4a7a',
        },
        secondary: {
          DEFAULT: '#BA0C2F',
          dark: '#8a0922',
          light: '#d42c4f',
        },
        accent: {
          blue: '#002f6c',
          red: '#BA0C2F',
          light: '#1ABC9C',
          dark: '#11806A',
        },
      }
    },
  },
  plugins: [],
}
