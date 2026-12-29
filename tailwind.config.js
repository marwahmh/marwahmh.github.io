/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
      colors: {
        paper: {
          50: '#FBF9F4',
          100: '#F5F1E9',
          200: '#E5DED2',
          300: '#D4C8B8',
        },
        rosewash: '#FAF3F1',
        ink: {
          400: '#a99c91',
          500: '#746960', // darkened from #81766c to reach 4.5:1 on paper backgrounds
          600: '#6b5b50',
          700: '#54463A',
          800: '#44372e',
          900: '#30261f',
        },
        accent: {
          300: '#F0B8B8',
          400: '#C75F71',
          500: '#b24b5e',
          600: '#963d51',
          700: '#783244',
          800: '#653c3b',
          900: '#54463A',
        },
        sage: '#A2AE9D',
        contrast: {
          300: '#C3D7D5',
          400: '#79A19E',
          500: '#4A7F7B',
          600: '#376966',
          700: '#2D5553',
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
