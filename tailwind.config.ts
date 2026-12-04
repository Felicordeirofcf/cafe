import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        espresso: { DEFAULT: '#1C1310', 800: '#2A1D18', 700: '#3B2A22', 600: '#4F392E' },
        caramel: { DEFAULT: '#C87F3F', light: '#E0A264', dark: '#A3622B' },
        cream: { DEFAULT: '#FAF5EE', 100: '#F3EADF', 200: '#E8DACA' },
        moss: '#5A6B4A',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 8px rgba(28,19,16,.06), 0 12px 32px rgba(28,19,16,.08)',
        lift: '0 4px 16px rgba(28,19,16,.10), 0 24px 56px rgba(28,19,16,.14)',
      },
      borderRadius: { xl2: '1.25rem' },
      opacity: {
        6: '.06', 8: '.08', 12: '.12', 15: '.15', 18: '.18', 22: '.22',
        35: '.35', 45: '.45', 55: '.55', 65: '.65', 85: '.85',
      },
    },
  },
  plugins: [],
} satisfies Config;
