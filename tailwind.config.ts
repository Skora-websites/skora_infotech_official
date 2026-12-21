import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Role tokens: these follow the section tone (light page / dark band).
        canvas: 'rgb(var(--canvas-rgb) / <alpha-value>)',
        body: 'rgb(var(--body-rgb) / <alpha-value>)',
        muted: 'rgb(var(--muted-rgb) / <alpha-value>)',
        card: '#f8fbff',
        panel: '#e3eaf4',
        // Brand absolutes.
        ink: '#08111f',
        night: '#002070',
        cloud: '#edf2f9',
        cream: '#e2eaf7',
        paper: '#cbd5e4',
        accent: 'rgb(var(--accent-rgb) / <alpha-value>)',
        green: 'var(--green)',
        danger: 'var(--danger)',
      },
      fontFamily: {
        display: ['Archivo', 'Inter', 'Arial', 'sans-serif'],
        body: ['"Instrument Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        site: '1440px',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(.2,.8,.2,1)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        blink: {
          '0%,49%': { opacity: '1' },
          '50%,100%': { opacity: '0' },
        },
      },
      animation: {
        marquee: 'marquee 42s linear infinite',
        blink: 'blink 1s step-end infinite',
      },
    },
  },
  plugins: [],
};

export default config;
