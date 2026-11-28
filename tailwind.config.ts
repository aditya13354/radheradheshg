import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  // Hover styles only apply to real pointers, so taps on phones never leave a stuck hover state
  future: { hoverOnlyWhenSupported: true },
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Sindoor red — the single accent on light surfaces
        maroon: {
          DEFAULT: '#9E2B1F',
          50: '#FBEFEC',
          100: '#F3D6CF',
          200: '#E3A99B',
          300: '#CF7866',
          400: '#B74A37',
          500: '#9E2B1F',
          600: '#832217',
          700: '#661A12',
          800: '#46120C',
          900: '#2A0B07',
        },
        // Muted brass — legacy detail colour
        gold: {
          DEFAULT: '#B8893B',
          50: '#FAF3E6',
          100: '#F1E3C6',
          200: '#E2C68E',
          300: '#CFA75E',
          400: '#B8893B',
          500: '#986F2E',
          600: '#775623',
          700: '#573F1A',
          800: '#382810',
          900: '#1C1408',
        },
        // Marigold — highlight used only on dark clay surfaces
        marigold: '#E9A23B',
        ivory: '#F7F2EA',
        paper: '#F7F2EA',
        sand: '#EEE5D7',
        // Fired-clay dark surface, warmer than plain black
        clay: {
          DEFAULT: '#2A1A13',
          light: '#3A251C',
          dark: '#1D120D',
        },
        terracotta: {
          DEFAULT: '#B5532F',
          light: '#D88A68',
          dark: '#8A3A1E',
        },
        ink: '#1F1712',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        hindi: ['var(--font-hindi)', 'serif'],
      },
      borderRadius: {
        media: '1.25rem',
      },
      boxShadow: {
        premium: '0 24px 48px -28px rgba(31, 23, 18, 0.45)',
        gold: '0 8px 24px -12px rgba(184, 137, 59, 0.25)',
        soft: '0 1px 0 rgba(31, 23, 18, 0.06)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(0deg, #B8893B, #B8893B)',
        'maroon-gradient': 'linear-gradient(0deg, #9E2B1F, #9E2B1F)',
      },
      letterSpacing: {
        tightest: '-0.035em',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        pulseDot: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.35' },
        },
      },
      animation: {
        'pulse-dot': 'pulseDot 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
