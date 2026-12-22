/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Keep in step with the tokens in app/globals.css
        night:  '#07123a',
        deep:   '#040b26',
        panel:  '#0d1c52',
        paper:  '#eef2ff',
        mist:   '#b3c0ec',
        marker: '#ffe34d',
      },
      fontFamily: {
        sans: ['var(--font-archivo)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        site: '1440px',
      },
    },
  },
  plugins: [],
}
