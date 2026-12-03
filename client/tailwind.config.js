import { createRequire } from 'module';

const require = createRequire(import.meta.url);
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
          DEFAULT: '#FF6B00',
          light: '#FF8533',
          dark: '#CC5500',
        },
        secondary: {
          DEFAULT: '#FFFFFF',
          off: '#F5F5F5',
          light: '#FAFAFA',
        },
        text: {
          primary: '#1A1A1A',
          secondary: '#4A4A4A',
          light: '#FFFFFF',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'custom': '0 4px 6px -1px rgba(255, 107, 0, 0.1), 0 2px 4px -1px rgba(255, 107, 0, 0.06)',
      }
    },
  },
  plugins: [],
};
