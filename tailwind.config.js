/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        moss: {
          DEFAULT: '#1F4A3F',
          light: '#2E6E5E',
          dark: '#14312A',
        },
        forest: {
          DEFAULT: '#1F4A3F',
          light: '#2E6E5E',
          dark: '#14312A',
        },
        clay: {
          DEFAULT: '#CC6A3C',
          light: '#DE8B61',
          dark: '#9E4E29',
        },
        cream: {
          DEFAULT: '#F4F1E9',
          dark: '#E7E3D8',
          light: '#FAF9F6',
        },
        charcoal: '#1A1A1A',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '3rem',
        '6xl': '4rem',
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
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
}
