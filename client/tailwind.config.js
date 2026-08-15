/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FAF9F6',
        ink: '#0F0F0F',
        'hero-yellow': '#FACC15',
        'hero-pink': '#F472B6',
        'soft-pink': '#FBCFE8',
        'accent-cyan': '#06B6D4',
        'accent-blue': '#2563EB',
        'card-bg': '#FFFFFF'
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'DM Sans', 'sans-serif'],
        mono: ['DM Mono', 'monospace']
      },
      boxShadow: {
        'neo': '4px 4px 0px 0px #000000',
        'neo-sm': '2px 2px 0px 0px #000000',
        'neo-lg': '6px 6px 0px 0px #000000',
        'neo-yellow': '4px 4px 0px 0px #FACC15',
        'neo-pink': '4px 4px 0px 0px #F472B6'
      },
      borderWidth: {
        '2': '2px',
        '3': '3px'
      }
    },
  },
  plugins: [],
};
