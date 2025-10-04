/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}', 
  ],

  theme: {
    extend: {
      colors: {
        'primary-bg': '#FFFFFF',
        'secondary-bg': '#EBEBEB',
        'button-bg': '#ADADAD',
        'border-color': '#212121',
        'text-color': '#000000',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'button-default': '1px 1px 1px 1px #212121',
        'button-active': '0 1px 0 0 #212121',
      },
    },
  },

  plugins: [],
};