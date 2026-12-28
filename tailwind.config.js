/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  // 'media' va in errore sul web con NativeWind 4: vedi src/hooks/useWebTheme.ts.
  darkMode: 'class',
  theme: {
    extend: {
      // I valori chiari e scuri sono in global.css.
      colors: {
        canvas: token('canvas'),
        surface: token('surface'),
        sunken: token('sunken'),
        line: token('line'),
        ink: token('ink'),
        muted: token('muted'),
        danger: token('danger'),
      },
    },
  },
  plugins: [],
};
