/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: '#050505',
        sith: '#E50914',
        crimson: '#8B0000',
        silver: '#C0C0C0',
        stark: '#F5F5F5'
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        cinematic: ['Cinzel', 'serif'],
        sans: ['Inter', 'sans-serif']
      }
    }
  },
  plugins: []
};
