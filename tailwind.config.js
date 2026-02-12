/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        light: {
          bg: '#F3F2F0',
          sectionBg: '#E9E7E4',
          card: '#FFFFFF',
          sidebar: '#DDE3EA',
          heading: '#2C3440',
          body: '#5C6672',
          secondary: '#8C949D',
          accent: '#4C6A92',
          accentHover: '#6A82B8',
          accentActive: '#3D587A',
        },
        dark: {
          bg: '#11161C',
          sectionBg: '#1B222B',
          card: '#232B36',
          sidebar: '#1E2630',
          heading: '#E4E7EB',
          body: '#B5BDC6',
          secondary: '#7C8794',
          accent: '#7C96C9',
          accentHover: '#92A8D6',
          accentActive: '#5F77A8',
        },
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
