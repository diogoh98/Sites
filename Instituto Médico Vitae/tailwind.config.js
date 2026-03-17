/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        teal:       '#0D7377',
        'teal-mid': '#14919B',
        'teal-light':'#E0F4F4',
        'teal-glow':'#32E0C4',
        navy:       '#14213D',
        'navy-mid': '#1D3461',
        'off-white':'#F7FAFA',
        linen:      '#EEF6F6',
        'warm-gray':'#6B7280',
        charcoal:   '#111827',
        'green-soft':'#D1FAE5',
        'green-text':'#065F46',
      },
      fontFamily: {
        lora:   ['Lora', 'Georgia', 'serif'],
        nunito: ['Nunito', 'sans-serif'],
        mono:   ['DM Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
