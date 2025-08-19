/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './nuxt.config.{js,ts}',
    './app.vue'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#eab308', // golden accent for CTAs / prices
          dark: '#c48f06'
        },
        dark: {
          bg: '#0f0f0f',      // site background
          card: '#1a1a1a',    // product card background
          text: '#f5f5f5',    // main text color
          muted: '#9ca3af'    // secondary text
        }
      },
      fontFamily: {
        sans: ['"Poppins"', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        card: '0 4px 20px rgba(0, 0, 0, 0.3)',
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
      },
    },
  },
  plugins: [],
}
