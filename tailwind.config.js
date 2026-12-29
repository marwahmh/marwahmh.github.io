/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Outfit', '"DM Sans"', 'ui-sans-serif', 'sans-serif'],
        poster: ['Figtree', 'Outfit', 'ui-sans-serif', 'sans-serif'],
      },
      colors: {
        night: { 800: '#1C1C26', 900: '#17171F', 950: '#0E0E14' },
        // Palette colours are CSS variables (see :root in src/index.css), so a
        // palette can be swapped in one place.
        paper: {
          50: 'rgb(var(--paper-50) / <alpha-value>)',
          100: 'rgb(var(--paper-100) / <alpha-value>)',
          200: 'rgb(var(--paper-200) / <alpha-value>)',
          300: 'rgb(var(--paper-300) / <alpha-value>)',
        },
        rosewash: 'rgb(var(--rosewash) / <alpha-value>)',
        ink: {
          400: 'rgb(var(--ink-400) / <alpha-value>)',
          500: 'rgb(var(--ink-500) / <alpha-value>)',
          600: 'rgb(var(--ink-600) / <alpha-value>)',
          700: 'rgb(var(--ink-700) / <alpha-value>)',
          800: 'rgb(var(--ink-800) / <alpha-value>)',
          900: 'rgb(var(--ink-900) / <alpha-value>)',
        },
        accent: {
          300: 'rgb(var(--accent-300) / <alpha-value>)',
          400: 'rgb(var(--accent-400) / <alpha-value>)',
          500: 'rgb(var(--accent-500) / <alpha-value>)',
          600: 'rgb(var(--accent-600) / <alpha-value>)',
          700: 'rgb(var(--accent-700) / <alpha-value>)',
          800: 'rgb(var(--accent-800) / <alpha-value>)',
          900: 'rgb(var(--accent-900) / <alpha-value>)',
        },
        sage: 'rgb(var(--sage) / <alpha-value>)',
        contrast: {
          300: 'rgb(var(--contrast-300) / <alpha-value>)',
          400: 'rgb(var(--contrast-400) / <alpha-value>)',
          500: 'rgb(var(--contrast-500) / <alpha-value>)',
          600: 'rgb(var(--contrast-600) / <alpha-value>)',
          700: 'rgb(var(--contrast-700) / <alpha-value>)',
        },
        rust: { 500: '#c46a3a', 600: '#a95427' },
        success: { 600: '#3d7a3f' },
        warning: { 600: '#a3812c' },
        error: { 600: '#b04a3c' },
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out both',
        'fade-in-up': 'fadeInUp 0.6s ease-out both',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
