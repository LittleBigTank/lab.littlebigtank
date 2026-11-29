/** @type {import('tailwindcss').Config} */

export default {
  content: [
    './index.html',
    './experiments/**/*.{js,ts,jsx,tsx}'
  ],

  theme: {
    screens: {
      sm: '479px',
      md: '599px',
      lg: '759px',
      xl: '979px',
      xl2: '1199px',
      xl3: '1599px'
    }
  },

  plugins: []
}