/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#050505',
        charcoal: '#0b0b0d',
        graphite: '#16161a',
        slate: '#26262c',
        ash: '#73747c',
        silver: '#c8cbd2',
        platinum: '#eceef2',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Syne"', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        editorial: '0.28em',
        widest: '0.38em',
      },
      backgroundImage: {
        'silver-gradient':
          'linear-gradient(135deg, #ffffff 0%, #a5a8b0 45%, #e4e6eb 70%, #6f727a 100%)',
        'glass-gradient':
          'linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.01) 100%)',
      },
    },
  },
  plugins: [],
};
