// Draw on a fixed pixel grid and display at integer multiples of the sprite size.
export function DesktopPlant({ species, className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 48" className={className} shapeRendering="crispEdges">
      {species === 'pothos' ? (
        <>
          <path fill="#568b91" d="M22 0h2v5h-2zm17 0h2v5h-2z" />
          <path fill="#477776" d="M23 12h3v7h-3v7h-3v8h-3v8h-3v6h-2v-8h3v-8h3v-8h3v-7h2zm14 0h3v8h3v7h4v8h4v9h-3v-7h-4v-8h-4v-7h-3zm-7 1h3v24h-2v7h-3v-9h2z" />
          <path fill="#376b68" d="M19 18h-6v2h-4v4H6v5h5v-2h6v-3h4v-6Zm3 9h6v2h3v4h-3v3h-5v-3h-3v-4Zm-8 9H8v2H5v4H3v4h6v-2h5v-3h2v-5Zm29-17h6v2h5v3h3v6h-6v-2h-6v-3h-3v-6Zm4 15h6v2h4v4h3v5h-5v-2h-6v-3h-3v-6Zm-17 4h7v2h3v6h-5v2h-5v-3h-2v-5Z" />
          <path fill="#81c6a9" d="M15 20h4v2h-4v2h-4v-2h4Zm8 9h4v3h-4ZM8 39h5v2H8Zm37-18h4v2h4v2h-5v-2h-3Zm5 15h3v2h4v2h-5v-2h-2Zm-18 4h4v2h-2v2h-3v-2h1Z" />
          <path fill="#c4ead0" d="M15 20h2v2h-2zm-6 19h2v2H9zm40-16h2v2h-2zm5 15h2v2h-2z" />
          <path fill="#244657" d="M16 5h31v5h-3v6H19v-6h-3Z" />
          <path fill="#609caf" d="M16 5h31v3H16zm5 5h4v5h-4zm7 0h2v5h-2z" />
          <path fill="#9ad6dc" d="M17 5h28v1H17z" />
        </>
      ) : (
        <>
          <path fill="#4c8c79" d="M30 37V22h-3v-6h-2v-5h2v4h3v6h2v15zm3 0V22h3v-6h4v-5h2v6h-4v6h-3v14zM29 36h-2v-8h-5v-4h-5v-2h6v4h6zm6 0h2v-8h5v-3h6v-2h-7v3h-6z" />
          {species === 'monstera' ? (
            <>
              <path fill="#3c8b7b" d="M5 10h4V6h6V3h9v3h4v5h2v6h-4v3h-7v2h-6v-3h5v-3h-8v2H6v-4h7v-2H5Zm28 1h4V7h5V3h9v3h6v4h3v5h-8v2h7v4h-5v-2h-7v3h5v3h-7v-2h-7v-3h-4Zm-27 13h6v-3h7v2h5v5h-5v3h-8v-3H5zm36 3h7v-3h8v3h4v4h-7v2h-8v-2h-4Z" />
              <path fill="#87cbb4" d="M9 10h6V7h8v2h4v4h-3v-2h-7v2H9Zm29 2h5V8h7v2h6v2h-8v3h-6v3h-4ZM9 25h5v-2h4v2h-3v2H9Zm38 3h5v-2h4v2h-3v2h-6Z" />
              <path fill="#153d3e" d="M17 8h4v2h-4zm3 7h3v2h-3zm24-4h4v2h-4zm4 6h3v2h-3z" />
              <path fill="#b9ead1" d="M15 6h7v1h-7zm29 0h6v1h-6z" />
            </>
          ) : (
            <>
              <path fill="#4d9686" d="M8 9h3V6h6v3h4V6h6v3h3v7h-3v4h-4v4h-3v4h-2v-4h-4v-4h-4v-4H8Zm29-2h3V4h6v3h3V4h7v3h3v8h-3v4h-4v4h-4v5h-2v-5h-4v-4h-4v-4h-2Zm-30 20h5v2h4v-2h6v3h2v5h-4v3h-3v3h-3v-3h-4v-3H7Zm37 3h4v2h4v-3h5v3h2v4h-4v3h-3v3h-2v-3h-4v-3h-3v-4Z" />
              <path fill="#a2d4ac" d="M11 9h5v3h4v8h-2v-5h-4v-2h-3zm30-2h4v3h4v3h-2v8h-2v-7h-3v-3h-1zm-30 24h4v3h2v3h-2v-2h-4zm36 3h4v3h2v2h-2v-1h-4Z" />
              <path fill="#cae8c1" d="M11 9h4v1h-4zm11 0h4v1h-4zm19-3h4v1h-4zm11 0h4v1h-4z" />
              <path fill="#366e73" d="M25 14h3v3h-3v4h-3v-3h3zm28-1h4v3h-3v5h-4v-3h3z" />
            </>
          )}
          <path fill="#152331" d="M17 38h30v3h-3v6H20v-6h-3z" />
          <path fill="#396381" d="M19 37h26v4H19zm3 5h20v5H22z" />
          <path fill="#80b7cc" d="M19 37h26v1H19zm4 5h3v4h-3zm5 0h2v4h-2z" />
        </>
      )}
    </svg>
  );
}

const PIXEL_ICONS = {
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
