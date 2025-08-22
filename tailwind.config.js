/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220, 70%, 50%)',
        accent: 'hsl(140, 70%, 45%)',
        bg: 'hsl(225, 15%, 95%)',
        surface: 'hsl(0, 0%, 100%)',
        text: 'hsl(220, 30%, 20%)',
        muted: 'hsl(220, 10%, 60%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 2px 12px hsla(220, 30%, 5%, 0.1)',
        'dropdown': '0 6px 16px hsla(220, 30%, 5%, 0.16)',
      },
      animation: {
        'fast': '100ms ease-out',
        'base': '200ms ease-out',
        'slow': '400ms ease-out',
      }
    },
  },
  plugins: [],
}