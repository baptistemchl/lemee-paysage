/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Backgrounds — vert nuit profond (inspiré logo)
        night:        '#0C1A0E',
        'night-mid':  '#111F12',
        'night-light':'#172918',
        // Vert lime du logo — LA couleur signature
        lime:         '#7AB340',
        'lime-dark':  '#5A8A20',
        'lime-light': '#96CC55',
        // Textes
        snow:         '#FFFFFF',
        pearl:        '#EEF2EE',
        silver:       '#B8C8BA',
        muted:        '#6E8870',
        // Brun chaud du logo (texte "lemée")
        bark:         '#3D2B1F',
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        body:    ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans:    ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in':  'fadeIn 1s ease forwards',
        'fade-up':  'fadeUp 0.8s ease forwards',
        float:      'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn:  { from:{ opacity:'0' },                              to:{ opacity:'1' } },
        fadeUp:  { from:{ opacity:'0', transform:'translateY(28px)' }, to:{ opacity:'1', transform:'translateY(0)' } },
        float:   { '0%,100%':{ transform:'translateY(0)' },           '50%':{ transform:'translateY(-8px)' } },
      },
    },
  },
  plugins: [],
};
