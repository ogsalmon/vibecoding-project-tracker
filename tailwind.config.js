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
        'brand-primary': '#DFC7EB',
        'action-primary': '#C5F58B',
        'brand-accent': '#A891CE',
        'botanical-shadow': '#203D39',
        'botanical-deep': '#365F56',
        'botanical-sage': '#598C7C',
        'botanical-mint': '#87B6A1',
        'botanical-highlight': '#BDD9C9',
        'surface-page': '#0D0B13',
        'surface-card': '#191523',
        'surface-elevated': '#282136',
        'text-primary': '#F3EDF7',
        'text-muted': '#B5A9C6',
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
      keyframes: {
        'plant-growth': {
          from: { opacity: '0.65', transform: 'translateY(2px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'plant-growth': 'plant-growth 160ms ease-out',
      },
    },
  },
  plugins: [],
};
