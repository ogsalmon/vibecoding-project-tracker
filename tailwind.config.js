const feature = '#BFE7C6';
const bug = '#F3A2C8';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        feature,
        bug,
        'brand-primary': '#D8C6F0',
        'action-primary': feature,
        'brand-accent': '#A58BCB',
        'botanical-sage': '#8DAFA3',
        'botanical-aqua': '#8ED8D1',
        'surface-page': '#0D0B13',
        'surface-card': '#191523',
        'surface-elevated': '#282136',
        'text-primary': '#F3EDF7',
        'text-muted': '#B8B0C8',
        'border-frame': '#665675',
        'type-feature': feature,
        'type-bug': bug,
        'due-safe': '#8ED8D1',
        'due-warning': '#F2D28B',
        'due-overdue': '#FF8EA3',
        'due-neutral': '#9FA3B2',
      },
      fontFamily: {
        display: ['Cinzel', 'Georgia', 'serif'],
        sans: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'monospace'],
        pixel: ['VT323', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
