/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'rose-gold': '#C4956A',
        'rose-gold-light': '#E8C9A8',
        'rose-gold-dark': '#8B5E3C',
        'off-white': '#FAF8F5',
        'linen': '#F2EDE6',
        'sage': '#7A9E8E',
        'sage-light': '#D4E6DF',
        'charcoal': '#1C1C1E',
        'warm-gray': '#6B6560',
      },
      fontFamily: {
        'cormorant': ['"Cormorant Garamond"', 'serif'],
        'jost': ['"Jost"', 'sans-serif'],
        'mono': ['"DM Mono"', 'monospace'],
      },
      borderRadius: {
        '2rem': '2rem',
        '2.5rem': '2.5rem',
        '3rem': '3rem',
        '4rem': '4rem',
      },
    },
  },
  plugins: [],
}
