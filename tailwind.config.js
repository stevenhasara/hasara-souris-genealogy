/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        parchment: '#FAF6EE',
        'parchment-deep': '#F4EFE4',
        'parchment-card': '#FFFDF9',
        stone: '#E2D9C8',
        'stone-dark': '#C9BEA9',
        ink: '#1F1C18',
        sepia: '#665E52',
        hasara: '#2B5B6C',
        lukacs: '#B85D3B',
        souris: '#26467A',
        spaliaras: '#6B7B3C',
        pow: '#9E2A2B',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        serif: ['"Newsreader"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        archival: '0 1px 2px rgba(31, 28, 24, 0.05), 0 8px 24px -8px rgba(31, 28, 24, 0.08)',
        'archival-lg': '0 4px 12px rgba(31, 28, 24, 0.06), 0 20px 44px -12px rgba(31, 28, 24, 0.14)',
        pill: '0 2px 10px rgba(31, 28, 24, 0.07), 0 0 0 1px rgba(226, 217, 200, 0.85)',
      },
    },
  },
  plugins: [],
};
