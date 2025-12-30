/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        tech: ['Rajdhani', 'sans-serif'],
      },
      colors: {
        cyber: {
          blue: "#00d2ff",
          purple: "#9d50bb",
          green: "#00ff87",
          dark: "#0a0a0c",
        },
        space: {
          900: '#050B14',
          800: '#0F172A',
        },
        mint: {
          400: '#34d399',
          500: '#10b981',
        },
        electric: {
          400: '#c084fc',
          500: '#a855f7',
        },
        sunset: {
          400: '#fb923c',
          500: '#f97316',
        }
      },
      backdropBlur: {
        xl: "20px",
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'ticker': 'ticker 30s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: 1, boxShadow: '0 0 20px rgba(168, 85, 247, 0.5)' },
          '50%': { opacity: .8, boxShadow: '0 0 40px rgba(168, 85, 247, 0.8)' },
        },
        ticker: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' },
        }
      }
    },
  },
  plugins: [],
}
