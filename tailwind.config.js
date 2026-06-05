/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        primary: {
          50: '#e6f1fa',
          100: '#bdd7ef',
          200: '#94bde4',
          300: '#6ba3d9',
          400: '#4289ce',
          500: '#1e6fb8',
          600: '#1e3a5f',
          700: '#162b47',
          800: '#0e1c30',
          900: '#080e1a',
        },
        accent: {
          50: '#e6faf5',
          100: '#b3f0e1',
          200: '#80e6cd',
          300: '#4ddcb9',
          400: '#1ad2a5',
          500: '#00d4aa',
          600: '#00aa88',
          700: '#007f66',
          800: '#005544',
          900: '#002a22',
        },
        warning: {
          50: '#fff2eb',
          100: '#ffd6c2',
          200: '#ffba99',
          300: '#ff9e70',
          400: '#ff8247',
          500: '#ff6b35',
          600: '#e55015',
          700: '#b33e10',
          800: '#802c0b',
          900: '#4d1a06',
        },
        dark: {
          50: '#e8ebf0',
          100: '#c4cbda',
          200: '#9fa9c3',
          300: '#7b88ad',
          400: '#576697',
          500: '#3d4e7d',
          600: '#2a3447',
          700: '#1e2535',
          800: '#121826',
          900: '#090c13',
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(0, 212, 170, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 212, 170, 0.8)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
};
