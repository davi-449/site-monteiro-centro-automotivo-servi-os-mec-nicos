/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
      },
      colors: {
        obsidian: {
          DEFAULT: '#090A0F',
          light: '#16171E',
          card: '#12131A'
        },
        carmine: {
          DEFAULT: '#E63946',
          hover: '#D6222F',
          dark: '#B51B27'
        },
        chrome: {
          DEFAULT: '#E4E7EB',
          dark: '#8D99AE'
        }
      },
      backgroundImage: {
        'glow-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}
