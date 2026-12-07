import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,md,js,ts}'],
  theme: {
    extend: {
      fontFamily: {
        // Fuentes del sistema: cero descargas, carga instantánea
        serif: ['Charter', '"Iowan Old Style"', '"Palatino Linotype"', 'Georgia', 'serif'],
        sans: ['system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      colors: {
        tinta: '#1a1a1a',
        papel: '#fdfcf9',
        acento: '#8a1c1c',
      },
    },
  },
  plugins: [typography],
};
