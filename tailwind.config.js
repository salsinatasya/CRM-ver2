/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        crm: {
          bg: '#fcfaee',
          surface: '#ffffff',
          'surface-card': '#f7f1ff',
          'surface-auth': '#fffcf5',
          dark: '#2f173f',
          accent: '#904bbb',
          orange: '#fa530f',
          border: '#e3d9e3',
          'border-light': '#e5e7eb',
          muted: '#82718c',
          'text-body': '#51425b',
          'text-dim': '#9a8d9f'
        }
      },
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
      },
      borderRadius: {
        'island': '36px',
        'pill': '9999px',
      },
      boxShadow: {
        'island': '4px 4px 30px 2px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}
