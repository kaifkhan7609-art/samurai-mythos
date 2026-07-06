/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0B0C0E',
          panel: '#14151B',
          deep: '#07080A',
        },
        crimson: {
          DEFAULT: '#A81F2D',
          bright: '#D42E3F',
          dim: '#5C121A',
        },
        gold: {
          DEFAULT: '#C9A24B',
          bright: '#E4C579',
          dim: '#7A6031',
        },
        petal: {
          DEFAULT: '#F0B8C9',
          dim: '#8C6270',
        },
        steel: {
          DEFAULT: '#DCEFFF',
          dim: '#7C93A3',
        },
        moon: '#E8E6DC',
      },
      fontFamily: {
        display: ['"Shippori Mincho"', 'serif'],
        body: ['"Zen Kaku Gothic New"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
      backgroundImage: {
        'ink-gradient': 'radial-gradient(120% 120% at 50% 0%, #14151B 0%, #0B0C0E 55%, #07080A 100%)',
        'crimson-glow': 'radial-gradient(50% 50% at 50% 50%, rgba(168,31,45,0.35) 0%, rgba(168,31,45,0) 70%)',
      },
      keyframes: {
        drift: {
          '0%': { transform: 'translateY(-10%) translateX(0)' },
          '100%': { transform: 'translateY(110vh) translateX(40px)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '45%': { opacity: '0.82' },
          '55%': { opacity: '0.94' },
        },
        pulseGlow: {
          '0%, 100%': { filter: 'drop-shadow(0 0 6px rgba(220,239,255,0.55))' },
          '50%': { filter: 'drop-shadow(0 0 18px rgba(220,239,255,0.9))' },
        },
      },
      animation: {
        drift: 'drift 14s linear infinite',
        flicker: 'flicker 4s ease-in-out infinite',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
