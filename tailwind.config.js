/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--bg) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        text: 'rgb(var(--text) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        accent: '#C5A26E',
        danger: '#FF4D4F',
      },
      borderRadius: { xl2: '1rem', '3xl': '1.25rem' },
      boxShadow: {
        card: '0 4px 14px rgba(0,0,0,.45)',
        nav:  '0 -2px 8px rgba(0,0,0,.5)',
      },
      fontFamily: { sans: ['Inter', 'sans-serif'] },
      spacing: { header: '3rem', nav: '3.5rem' },
      keyframes: {
        fadeIn: { '0%':{opacity:0}, '100%':{opacity:1} },
        scaleIn:{ '0%':{transform:'scale(.9)',opacity:0}, '100%':{transform:'scale(1)',opacity:1}},
      },
      animation: {
        fade: 'fadeIn .3s ease-out',
        pop:  'scaleIn .25s ease-out',
      },
    },
  },
  plugins: [],
};
