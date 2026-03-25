/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'pixel-green': {
          100: '#c8f8c8',
          200: '#a8e8a8',
          300: '#88d888',
          400: '#68c868',
          500: '#48b848',
          600: '#38a838',
          700: '#289828',
          800: '#188818',
          900: '#087808',
        },
        'pixel-gold': {
          100: '#fff8c8',
          200: '#ffe8a8',
          300: '#ffd888',
          400: '#ffc868',
          500: '#ffb848',
          600: '#efa838',
          700: '#df9828',
          800: '#cf8818',
          900: '#bf7808',
        },
        'pixel-red': {
          100: '#f8c8c8',
          200: '#e8a8a8',
          300: '#d88888',
          400: '#c86868',
          500: '#b84848',
          600: '#a83838',
          700: '#982828',
          800: '#881818',
          900: '#780808',
        },
        'pixel-blue': {
          100: '#c8e8f8',
          200: '#a8d8e8',
          300: '#88c8d8',
          400: '#68b8c8',
          500: '#48a8b8',
          600: '#3898a8',
          700: '#288898',
          800: '#187888',
          900: '#086878',
        },
        'pixel-dark': '#1a1a2e',
        'pixel-darker': '#0f0f1a',
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'cursive'],
      },
      imageRendering: {
        'pixelated': 'pixelated',
      },
      animation: {
        'pixel-bounce': 'pixelBounce 0.5s steps(4) infinite',
        'pixel-pulse': 'pixelPulse 1s steps(4) infinite',
        'float': 'float 3s ease-in-out infinite',
        'coin-spin': 'coinSpin 2s linear infinite',
      },
      keyframes: {
        pixelBounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pixelPulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        coinSpin: {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(360deg)' },
        },
      },
    },
  },
  plugins: [],
}
