/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core brand palette — clinical blue with a soft teal pulse accent
        primary: {
          50: '#eef6ff',
          100: '#d9ebff',
          200: '#b8dbff',
          300: '#86c3ff',
          400: '#4da3ff',
          500: '#1f81f7',
          600: '#1263db',
          700: '#0f4fb3',
          800: '#12428f',
          900: '#153a72',
          950: '#0d2247'
        },
        accent: {
          50: '#effefa',
          100: '#c8fdef',
          200: '#92fadf',
          300: '#54efcc',
          400: '#22d9b6',
          500: '#0abd9c',
          600: '#04977e',
          700: '#077867',
          800: '#0a5f53',
          900: '#0c4e46'
        },
        vital: '#ff5d73',
        surface: {
          light: '#f6f9fd',
          dark: '#0b1220'
        }
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(18, 66, 143, 0.10)',
        'glass-dark': '0 8px 32px 0 rgba(0, 0, 0, 0.35)',
        glow: '0 0 0 1px rgba(31,129,247,0.15), 0 8px 24px -4px rgba(31,129,247,0.35)'
      },
      backgroundImage: {
        'grid-light': 'radial-gradient(circle, rgba(31,129,247,0.08) 1px, transparent 1px)',
        'hero-gradient': 'linear-gradient(135deg, #0f4fb3 0%, #1263db 45%, #0abd9c 100%)'
      },
      animation: {
        'pulse-line': 'pulse-line 2.4s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'fade-up': 'fade-up 0.6s ease forwards'
      },
      keyframes: {
        'pulse-line': {
          '0%': { strokeDashoffset: '400' },
          '100%': { strokeDashoffset: '0' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' }
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      }
    },
  },
  plugins: [],
}
