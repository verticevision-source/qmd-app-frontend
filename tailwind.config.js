/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        qmd: {
          black:  '#0a0a0a',
          dark:   '#111111',
          surface:'#1a1a1a',
          raised: '#222222',
          border: '#2a2a2a',
          gold:   '#c9a84c',
          'gold-light': '#e8c97a',
          'gold-dim':   '#7a6030',
          text:   '#f0ece0',
          muted:  '#6b6b6b',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
