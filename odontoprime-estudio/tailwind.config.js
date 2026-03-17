/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1F3A',
          mid: '#16355E',
          light: '#1E4A80',
        },
        silver: {
          DEFAULT: '#C0C8D4',
          light: '#E8ECF0',
        },
        gold: {
          DEFAULT: '#B8960C',
          light: '#E8D48A',
        },
        'off-white': '#F8F9FA',
        charcoal: '#111827',
        'warm-gray': '#6B7280',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Playfair Display"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
