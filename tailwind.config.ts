import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './composables/**/*.{js,ts}',
    './plugins/**/*.{js,ts}',
    './app.{js,ts,vue}',
    './Error.{js,ts,vue}',
    './error.{js,ts,vue}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Kanit', 'Plus Jakarta Sans', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Kanit', 'sans-serif']
      },
      colors: {
        dark: {
          900: '#070a12',
          800: '#0d1222',
          700: '#161f36',
          600: '#1f2b4a'
        },
        brand: {
          cyan: '#00f2fe',
          blue: '#4facfe',
          violet: '#7b2cbf',
          pink: '#f72585',
          neon: '#39ff14'
        }
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'neon-cyan': '0 0 20px rgba(0, 242, 254, 0.4)',
        'neon-pink': '0 0 20px rgba(247, 37, 133, 0.4)',
        'neon-violet': '0 0 20px rgba(123, 44, 191, 0.4)'
      }
    }
  }
}
