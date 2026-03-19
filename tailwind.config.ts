import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        green: {
          DEFAULT: '#1B8A3E',
          dark: '#0D5C26',
          light: '#2DB055',
          pale: '#E8F5EE',
        },
        pink: {
          DEFAULT: '#F2456A',
          light: '#FF6B8A',
          pale: '#FFF0F3',
        },
        yellow: '#FFD166',
        orange: '#FF8C42',
        bg: '#FAFAF5',
      },
      fontFamily: {
        clash: ['Clash Display', 'sans-serif'],
        jakarta: ['Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
