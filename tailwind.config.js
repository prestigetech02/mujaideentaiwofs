/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#0B0F12',
          bgSecondary: '#0E1A17',
          surface: '#0f172a',
          border: '#1e293b',
        },
        accent: {
          blue: '#3b82f6',
          purple: '#8b5cf6',
          teal: '#14b8a6',
          green: '#22E58A',
        },
        text: {
          white: '#FFFFFF',
          muted: '#9AA0A6',
          gray: '#A0A6AD',
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
        'wave': 'wave 1.5s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        wave: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '10%, 30%': { transform: 'rotate(14deg)' },
          '20%': { transform: 'rotate(-8deg)' },
          '40%, 60%': { transform: 'rotate(-8deg)' },
          '50%': { transform: 'rotate(14deg)' },
        },
      },
    },
  },
  plugins: [],
}

