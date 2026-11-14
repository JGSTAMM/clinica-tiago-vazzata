import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        champagne: {
          50: '#FAF8F5',
          100: '#F4EFE6',
          200: '#EAE1D1',
          300: '#DFD1BA',
          400: '#CDB795',
          500: '#B89D73',
        },
        dourado: {
          light: '#DFC17B',
          DEFAULT: '#C5A059',
          dark: '#9E7B4F',
          deep: '#735732',
        },
        bordo: {
          light: '#A62A43',
          DEFAULT: '#721828',
          dark: '#54101D',
        },
        espresso: {
          50: '#F6F5F4',
          100: '#E7E4E2',
          300: '#AFA8A3',
          700: '#3D332D',
          800: '#2A201B',
          900: '#1C1512',
          950: '#0F0B09',
        },
        saude: {
          light: '#25A9A7',
          DEFAULT: '#1B807E',
          dark: '#135C5B',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft-glow': '0 0 25px -5px rgba(197, 160, 89, 0.25)',
        '3d-lift': '0 20px 40px -15px rgba(28, 21, 18, 0.15)',
        'bordo-glow': '0 0 25px -5px rgba(114, 24, 40, 0.3)',
      },
    },
  },
  plugins: [],
}

export default config
