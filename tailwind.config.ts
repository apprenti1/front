import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f4f7fb',
          100: '#e6edf6',
          200: '#c8d6e8',
          300: '#9cb3d2',
          400: '#6988b4',
          500: '#456a9c',
          600: '#355383',
          700: '#2c446b',
          800: '#1f3252',
          900: '#132340',
          950: '#0a1528',
        },
        brand: {
          50: '#eaf5ff',
          100: '#d6ebff',
          200: '#a8d3ff',
          300: '#73b4ff',
          400: '#3d8cff',
          500: '#0f6bff',
          600: '#0055e0',
          700: '#0045b8',
          800: '#003a95',
          900: '#072e72',
        },
        flame: {
          500: '#ff6b2c',
          600: '#ef5a1a',
        },
        surface: '#f6f8fc',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(19, 35, 64, 0.04), 0 4px 16px rgba(19, 35, 64, 0.06)',
        raised: '0 2px 4px rgba(19, 35, 64, 0.05), 0 12px 32px rgba(19, 35, 64, 0.08)',
        'brand-glow': '0 8px 32px rgba(15, 107, 255, 0.35)',
      },
      animation: {
        pulseDot: 'pulseDot 2s infinite',
      },
      keyframes: {
        pulseDot: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(15, 107, 255, 0.6)' },
          '50%': { boxShadow: '0 0 0 8px rgba(15, 107, 255, 0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
