/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#f8f6f1',
        surface: '#ffffff',
        'surface-dark': '#1a1a2e',
        border: '#e0dbd0',
        primary: '#1a1a2e',
        muted: '#8a8680',
        accent: '#2d6a4f',
        'accent-secondary': '#c9a84c',
        highlight: '#e8f0eb',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        subheading: ['"Libre Baskerville"', 'serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      borderRadius: {
        none: '0',
        sm: '0.125rem',
        DEFAULT: '0.25rem',
        md: '0.375rem',
        lg: '6px',
        xl: '6px',
        '2xl': '6px',
        '3xl': '6px',
        full: '6px', // Constrain all larger radii
      }
    },
  },
  plugins: [],
}
