/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#181717',
        grayBackground: '#232323',
        primary: '#fffddb',
        accent: '#7eac81',
        accentTwo: '#bb7bfc',
        accentThree: '#dad45e',
        highlight: '#5ff77d',
        muted: '#7ea18b',
        crt: '#a9a9b6',
        crtGlow: '#99ffa49c',
        crtGlowBox: '#99ffa41f',
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'Courier New', 'monospace'],
      },
      animation: {
        'blinking': 'blinking 1.2s linear infinite',
        'rotating': 'rotating 8s linear infinite',
        'rotating-slow': 'rotating 120s linear infinite',
        'swap': 'swap 2.3s linear infinite alternate',
      },
      keyframes: {
        blinking: {
          '0%, 100%': { opacity: '0.2' },
          '50%': { opacity: '1' },
        },
        rotating: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        swap: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(100%)' },
        }
      }
    },
  },
  plugins: [],
}
