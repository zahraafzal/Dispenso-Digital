/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        royal: '#0F4C9C',
        ocean: '#1466B5',
        navy: '#0C2D5E',
        ink: '#16181D',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        condensed: ['"Roboto Condensed"', '"Arial Narrow"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(12,45,94,0.06), 0 18px 40px -22px rgba(12,45,94,0.28)',
        'card-hover': '0 2px 4px rgba(12,45,94,0.06), 0 28px 56px -24px rgba(15,76,156,0.38)',
        glow: '0 30px 80px -20px rgba(27,117,200,0.65)',
      },
    },
  },
  plugins: [],
};
