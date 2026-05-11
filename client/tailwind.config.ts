import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        yellow: { DEFAULT: '#FFC015', 500: '#FFC015' },
        dark: { DEFAULT: '#191917', section: '#0d0d0d' },
        brand: {
          yellow: '#FFC015',
          dark: '#191917',
          'dark-section': '#0d0d0d',
          pink: '#FF698D',
          purple: '#9C55F9',
          border: '#e8e8e4',
        }
      },
      fontFamily: {
        sans: ['Georgia', 'serif'],
      },
      spacing: {
        page: '120px',
      },
      animation: {
        'ken-burns': 'ken-burns 18s ease-in-out infinite alternate',
        'float-in': 'float-in 0.55s ease forwards',
        'fade-in': 'fadeIn 0.4s ease forwards',
      },
      keyframes: {
        'ken-burns': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
        'float-in': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        }
      }
    }
  },
  plugins: []
}

export default config
