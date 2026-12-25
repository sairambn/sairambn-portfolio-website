import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: 'rgb(var(--canvas) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        'surface-2': 'rgb(var(--surface-2) / <alpha-value>)',
        paper: 'rgb(var(--paper) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        'accent-2': 'rgb(var(--accent-2) / <alpha-value>)',
        desk: 'rgb(var(--desk-bg) / <alpha-value>)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
        script: ['var(--font-script)', 'cursive'],
      },
      fontSize: {
        'script-xl': [
          'clamp(4rem, 10vw, 7.6rem)',
          { lineHeight: '0.88', letterSpacing: '0.01em', fontWeight: '400' },
        ],
        'display-lg': [
          'clamp(2.35rem, 5vw, 3.85rem)',
          { lineHeight: '1.03', letterSpacing: '-0.03em', fontWeight: '600' },
        ],
        'display-md': [
          'clamp(1.9rem, 3.8vw, 2.9rem)',
          { lineHeight: '1.06', letterSpacing: '-0.025em', fontWeight: '600' },
        ],
        'display-sm': [
          'clamp(1.2rem, 2.1vw, 1.55rem)',
          { lineHeight: '1.2', letterSpacing: '-0.018em', fontWeight: '600' },
        ],
      },
      maxWidth: {
        site: '1320px',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(18,20,26,0.04), 0 8px 28px -12px rgba(18,20,26,0.08)',
        lift: '0 2px 6px rgba(18,20,26,0.06), 0 22px 48px -18px rgba(18,20,26,0.16)',
        'soft-dark': '0 1px 2px rgba(0,0,0,0.4), 0 12px 32px -12px rgba(0,0,0,0.65)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 2.8s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
