import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Sindoor red — the single accent colour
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
        // Muted ochre — used sparingly for hairlines and small details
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
        ivory: '#F5EFE6',
        paper: '#F5EFE6',
        sand: '#EAE0D1',
        terracotta: {
          DEFAULT: '#B5532F',
          light: '#D88A68',
          dark: '#8A3A1E',
        },
        ink: '#1E1915',
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'Georgia', 'serif'],
        body: ['var(--font-dmsans)', 'system-ui', 'sans-serif'],
        hindi: ['var(--font-noto-devanagari)', 'sans-serif'],
      },
      boxShadow: {
        premium: '0 20px 40px -24px rgba(30, 25, 21, 0.35)',
        gold: '0 8px 24px -12px rgba(184, 137, 59, 0.25)',
        soft: '0 1px 0 rgba(30, 25, 21, 0.06)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(0deg, #B8893B, #B8893B)',
        'maroon-gradient': 'linear-gradient(0deg, #9E2B1F, #9E2B1F)',
      },
      letterSpacing: {
        tightest: '-0.035em',
      },
    },
  },
  plugins: [],
};

export default config;
