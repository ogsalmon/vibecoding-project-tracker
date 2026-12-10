const feature = '#C5F58B';
const bug = '#F59ACB';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        feature,
        bug,
        'brand-primary': '#DFC7EB',
        'action-primary': '#C5F58B',
        'brand-accent': '#A891CE',
        'surface-page': '#0D0B13',
        'surface-card': '#191523',
        'surface-elevated': '#282136',
        'text-primary': '#F3EDF7',
        'text-muted': '#B5A9C6',
        'border-frame': '#665675',
        'type-feature': feature,
        'type-bug': bug,
        'due-safe': '#91D5D0',
        'due-warning': '#F5CE80',
        'due-overdue': '#FF879C',
        'due-neutral': '#A5A0B1',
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
