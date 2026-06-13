/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(79, 70, 229, 0.35)',
        card: '0 4px 6px -1px rgba(15, 23, 42, 0.06), 0 20px 40px -12px rgba(79, 70, 229, 0.12)',
      },
    },
  },
  plugins: [],
};
