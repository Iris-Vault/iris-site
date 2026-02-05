module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,astro}',
    './public/index.html',
  ],
  theme: {
    extend: {
      fontFamily: {
        'encode': ['"Encode Sans Expanded"', 'Arial', 'Helvetica', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
