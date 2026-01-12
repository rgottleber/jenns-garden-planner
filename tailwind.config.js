/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}', './index.html'],
  theme: {
    extend: {
      colors: {
        sage: '#B8C5B0',
        blush: '#F4D3D3',
        cream: '#F5F1E8',
        lavender: '#D4C5E2',
        peach: '#FADDC4',
        terracotta: '#D89B7D',
        forest: '#6B8E6F',
        'warm-gray': '#8B8680',
      },
      fontFamily: {
        serif: ['Crimson Pro', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'cozy': '12px',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.08)',
        'lifted': '0 4px 16px rgba(0, 0, 0, 0.12)',
      }
    },
  },
  plugins: [],
}

