import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f2f7ff',
          100: '#e6f0ff',
          200: '#bfd6ff',
          300: '#8fb6ff',
          400: '#5f95ff',
          500: '#2f74ff',
          600: '#1f5cd6',
          700: '#1746a6',
          800: '#103276',
          900: '#091d46'
        },
        accent: {
          500: '#00c389',
          600: '#00a874'
        }
      }
    }
  },
  plugins: []
} satisfies Config