import type { Config } from 'tailwindcss';

export default {
  content: ['./client/src/**/*.{ts,tsx}', './client/index.html'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        griseus: {
          bg: '#0a0f1a',
          card: '#111827',
          border: '#1f2937',
          accent: '#6366f1',
          green: '#22c55e',
          yellow: '#eab308',
          red: '#ef4444',
          orange: '#f97316',
          cyan: '#06b6d4',
          muted: '#6b7280',
          text: '#e5e7eb',
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
