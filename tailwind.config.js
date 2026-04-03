/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        obsidian: {
          50: '#f0f0f5',
          100: '#e0e0eb',
          200: '#c2c2d6',
          300: '#9b9bbf',
          400: '#7474a8',
          500: '#5c5c96',
          600: '#484880',
          700: '#38386b',
          800: '#252540',
          900: '#13131f',
          950: '#080810',
        },
        aurora: {
          cyan: '#00e5ff',
          teal: '#00bfa5',
          violet: '#7c4dff',
          pink: '#ff4081',
          gold: '#ffd740',
          green: '#00e676',
        },
      },
      animation: {
        'float': 'float 8s ease-in-out infinite',
        'float-delayed': 'float 10s ease-in-out infinite 2s',
        'float-slow': 'float 14s ease-in-out infinite 4s',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
        'drift': 'drift 25s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '33%': { transform: 'translateY(-30px) translateX(15px)' },
          '66%': { transform: 'translateY(20px) translateX(-10px)' },
        },
        drift: {
          '0%': { transform: 'translateX(-100px) translateY(0)' },
          '100%': { transform: 'translateX(calc(100vw + 100px)) translateY(-50px)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(0, 229, 255, 0.3)',
        'glow-violet': '0 0 20px rgba(124, 77, 255, 0.3)',
        'glow-green': '0 0 20px rgba(0, 230, 118, 0.3)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.3)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.2)',
      },
    },
  },
  plugins: [],
}
