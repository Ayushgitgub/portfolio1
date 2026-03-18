/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#05070b',
        surface: '#0a0e16',
        surface2: '#0d1220',
        line: 'rgba(255,255,255,0.08)',
        text: '#f5f7fb',
        muted: '#96a0b8',
        blueGlow: '#4da3ff',
        purpleGlow: '#7c5cff',
        amberGlow: '#f5a623'
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,255,255,0.06), 0 0 32px rgba(77,163,255,0.12)',
        glowStrong: '0 0 0 1px rgba(255,255,255,0.08), 0 0 60px rgba(124,92,255,0.22)'
      },
      backgroundImage: {
        cinematic:
          'radial-gradient(circle at top left, rgba(77,163,255,0.16), transparent 28%), radial-gradient(circle at top right, rgba(124,92,255,0.14), transparent 30%), linear-gradient(180deg, #05070b 0%, #060912 35%, #040508 100%)'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
}
