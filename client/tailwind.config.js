/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        background: 'var(--bg-app)',
        ink: 'var(--text-main)',
        'hero-yellow': 'var(--accent-yellow)',
        'hero-pink': 'var(--accent-pink)',
        'soft-pink': '#FBCFE8',
        'accent-cyan': 'var(--accent-cyan)',
        'accent-emerald': 'var(--accent-emerald)',
        'card-bg': 'var(--bg-card)'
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
