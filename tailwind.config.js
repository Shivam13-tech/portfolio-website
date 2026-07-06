/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0A0E14',
          900: '#0D1219',
          800: '#121926',
          700: '#1A2333',
          600: '#25324A',
        },
        amber: {
          400: '#FFB454',
          500: '#F5A623',
          600: '#D98B12',
        },
        cyan: {
          300: '#7FD6E0',
          400: '#4FC1CE',
          500: '#2FA9B8',
        },
        paper: '#E8E6DF',
        muted: '#8A94A6',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        display: ['"Space Grotesk"', 'ui-sans-serif', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(rgba(127,214,224,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(127,214,224,0.06) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}
