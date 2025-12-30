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
          50: '#F5F5F5',
          100: '#E5E5E5',
          200: '#D4D4D4',
          300: '#A3A3A3',
          400: '#737373',
          500: '#000000', // Pure Black
          600: '#000000',
          700: '#000000',
          800: '#171717',
          900: '#0A0A0A',
          950: '#000000',
        },
        surface: {
          50: '#FFFFFF',
          100: '#FFFFFF',
          200: '#F5F5F5',
          300: '#E5E5E5',
          400: '#D4D4D4',
          500: '#737373',
        },
        // Mapped to Neutral Grays (0 Saturation) to avoid any brown tint
        slate: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E5E5E5',
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0A0A0A',
        },
        accent: {
          light: '#E5E5E5',
          DEFAULT: '#000000',
          dark: '#171717',
          purple: '#404040',
        },
        sky: {
          500: '#000000',
          600: '#171717',
        },
        blue: {
          500: '#000000',
          600: '#171717',
        }
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Outfit', 'Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
