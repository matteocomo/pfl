/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './*.html',
    './2026/*.html',
    './assets/**/*.js',
    './*.js'
  ],
  theme: {
    extend: {
      colors: {
        night: '#0b1120',
        nightLight: '#151e32',
        avio: '#94a3b8',
        avioLight: '#e2e8f0',
        topaz: '#f59e0b',
        topazDark: '#d97706'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Orbitron', 'Impact', 'sans-serif']
      }
    }
  },
  plugins: []
};
