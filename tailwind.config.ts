import type { Config } from 'tailwindcss';
import typography from '@tailwindcss/typography';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0b1220'
      },
      boxShadow: {
        soft: '0 12px 30px rgba(18, 25, 41, 0.08)'
      }
    }
  },
  plugins: [typography]
};

export default config;
