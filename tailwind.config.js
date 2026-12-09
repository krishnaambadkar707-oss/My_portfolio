/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0b061c',
        surface: '#130a2e',
        'surface-elevated': '#1a0e3f',
        paper: '#f5f3ff',
        mute: '#bcb6d8',
        line: 'rgba(138, 63, 252, 0.28)',
        accent: '#00f5ff',
        cyan: {
          DEFAULT: '#00f5ff',
          light: '#5cf8ff',
          dark: '#00c7d1',
        },
        amethyst: {
          DEFAULT: '#8a3ffc',
          light: '#b37eff',
          dark: '#6423c4',
          deep: '#3a1078',
          canvas: '#0b061c',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'Times New Roman', 'serif'],
        sans: ['"Hanken Grotesk"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      letterSpacing: { widest2: '0.28em' },
    },
  },
  plugins: [],
}
