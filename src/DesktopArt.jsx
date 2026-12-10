import growthSheet from './assets/botanical-growth.png';
import hangingPothos from './assets/hanging-pothos.png';
import hangingScindapsus from './assets/hanging-scindapsus.png';
import hangingPhilodendron from './assets/hanging-philodendron.png';

// Rows match the 96 × 96 frames in the botanical sprite sheet.
export const PLANT_NAMES = {
  monstera: 'Monstera Deliciosa',
  'monstera-mint': 'Monstera Mint',
  'monstera-bulbasaur': 'Monstera Bulbasaur',
  'monstera-adansonii': 'Monstera Adansonii',
  'alocasia-longiloba': 'Alocasia Longiloba Purple',
  'alocasia-black-velvet': 'Alocasia Black Velvet',
  'philodendron-spiritus': 'Philodendron Spiritus Sancti',
  philodendron: 'Philodendron Melanochrysum',
  'hoya-mauna-loa': 'Hoya Mauna Loa',
  scindapsus: 'Scindapsus Exotica',
  pothos: 'Pothos',
};
const SPECIES = Object.keys(PLANT_NAMES);

export function DesktopPlant({ species, stage = 4, className = '' }) {
  const row = SPECIES.indexOf(species);
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-no-repeat [image-rendering:pixelated] ${className}`}
      style={{
        backgroundImage: `url(${growthSheet})`,
        backgroundPosition: `${stage * 25}% ${row * 100 / (SPECIES.length - 1)}%`,
        backgroundSize: `500% ${SPECIES.length * 100}%`,
      }}
    />
  );
}

const HANGING_SPRITES = { pothos: hangingPothos, scindapsus: hangingScindapsus, philodendron: hangingPhilodendron };

export function HangingPlant({ species, className }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none relative block after:absolute after:left-1/2 after:top-0 after:size-[5px] after:-translate-x-1/2 after:-translate-y-1/2 after:border after:border-brand-accent/70 after:bg-surface-page ${className}`}>
      <img src={HANGING_SPRITES[species]} alt="" draggable="false" className="size-full [image-rendering:pixelated]" />
    </span>
  );
}


const PIXEL_ICONS = {
  grip: 'M4 2h3v3H4zm5 0h3v3H9zM4 7h3v3H4zm5 0h3v3H9zM4 12h3v3H4zm5 0h3v3H9z',
  anchor: 'M6 1h4v4H9v2h3v2H9v4h3v-2h3v3h-2v2H3v-2H1v-3h3v2h3V9H4V7h3V5H6zm1 1v2h2V2z',
  presentation: 'M1 2h14v9H9v2h2v2H5v-2h2v-2H1zm2 2v5h10V4z',
  demo: 'M1 2h14v12H1zm2 2v8h10V4zm3 1h2v2h2v2H8v2H6z',
  report: 'M3 1h8v2h2v12H3zm2 2v10h6V5H9V3zm1 4h4v1H6zm0 3h4v1H6z',
  documentation: 'M1 2h5v1h4V2h5v11h-5v1H6v-1H1zm2 2v7h3v1h1V5H6V4zm9 0h-2v1H9v7h1v-1h3V4z',
  external: 'M8 1h7v7h-2V4L8 9 7 8l5-5H8zM1 4h5v2H3v7h7v-3h2v5H1z',
  copy: 'M1 1h10v3H9V3H3v8h2v2H1zm5 4h9v10H6zm2 2v6h5V7z',
  edit: 'M11 1h2v1h2v2h1v2l-2 2-5-5zM8 4l5 5-6 6-7 1 1-7zm-6 7-1 4 4-1z',
  clock: 'M4 1h8v2h2v2h1v6h-1v2h-2v2H4v-2H2v-2H1V5h1V3h2zm0 4H3v6h1v2h8v-2h1V5h-1V3H4zm3 0h2v3h3v2H7z',
  warning: 'M7 1h2v2h2v3h2v3h2v3h1v3H0v-3h1V9h2V6h2V3h2zm0 5v4h2V6zm0 5v2h2v-2z',
  overdue: 'M4 1h8v2h2v2h1v6h-1v2h-2v2H4v-2H2v-2H1V5h1V3h2zm3 3v5h2V4zm0 6v2h2v-2z',
  'no-deadline': 'M2 7h12v2H2z',
  sparkle: 'M6 1h2v4h2v2h4v2h-4v2H8v4H6v-4H4V9H0V7h4V5h2zm7 0h1v2h2v1h-2v2h-1V4h-2V3h2z',
  bug: 'M3 1h2v2h2v2h2V3h2V1h2v2h-2v2h2v3h3v2h-3v2h2v2h-3v1H4v-1H1v-2h2v-2H0V8h3V5h2V3H3zm4 6v6h2V7z',
  board: 'M1 2h14v12H1zm2 3v7h2V5zm4 0v7h2V5zm4 0v7h2V5z',
  todo: 'M3 2h10v12H3zm2 2v8h6V4z',
  'in-progress': 'M4 2h2v2h3v2h3v2h2v1h-2v2H9v2H6v2H4z',
  review: 'M2 5h3V3h6v2h3v2h2v2h-2v2h-3v2H5v-2H2V9H0V7h2zm4 1v4h4V6z',
  done: 'M12 3h3v3h-2v2h-2v2H9v2H7v2H5v-2H3v-2H1V7h3v2h3V7h2V5h3z',
  moon: 'M6 1h6v2H9v2H7v5h2v2h3v2H6v-2H3v-2H2V5h2V3h2z',
};

export function PixelIcon({ name, className = 'size-4' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className={className} shapeRendering="crispEdges">
      <path d={PIXEL_ICONS[name]} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}
