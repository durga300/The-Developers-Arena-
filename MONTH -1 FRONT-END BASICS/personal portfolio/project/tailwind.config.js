/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef2f7',
          100: '#d1dbe8',
          200: '#b3c5da',
          300: '#95afcc',
          400: '#7799be',
          500: '#5983b0',
          600: '#48699c',
          700: '#3b4f87',
          800: '#2c3e50', // base primary
          900: '#1a2639',
        },
        secondary: {
          50: '#e8f4fc',
          100: '#c7e2f4',
          200: '#a4d0ed',
          300: '#81bee6',
          400: '#5eacdf',
          500: '#3b9ad8',
          600: '#3498db', // base secondary
          700: '#2b7cb3',
          800: '#23618c',
          900: '#1a4664',
        },
        accent: {
          50: '#fbeae8',
          100: '#f7cec9',
          200: '#f2afa9',
          300: '#ed8f88',
          400: '#e96e64',
          500: '#e44e43',
          600: '#e74c3c', // base accent
          700: '#c63c2e',
          800: '#a62d20',
          900: '#851d14',
        },
        success: {
          50: '#e8f7ed',
          100: '#c6ead3',
          200: '#a3dcb8',
          300: '#80ce9d',
          400: '#5dc183',
          500: '#3ab369',
          600: '#2ecc71', // base success
          700: '#25a75c',
          800: '#1c8347',
          900: '#145e32',
        },
        warning: {
          50: '#fef8e8',
          100: '#fceec6',
          200: '#fbe4a4',
          300: '#f9d97f',
          400: '#f8ce5b',
          500: '#f6c336',
          600: '#f39c12', // base warning
          700: '#c87e10',
          800: '#9e610c',
          900: '#744509',
        },
        error: {
          50: '#fcebe9',
          100: '#f7cecc',
          200: '#f2afac',
          300: '#ed8f8c',
          400: '#e86f6b',
          500: '#e34f4b',
          600: '#c0392b', // base error
          700: '#9c2e23',
          800: '#78231a',
          900: '#541812',
        },
        light: '#f8f9fa',
        dark: '#121212',
      },
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 5s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};