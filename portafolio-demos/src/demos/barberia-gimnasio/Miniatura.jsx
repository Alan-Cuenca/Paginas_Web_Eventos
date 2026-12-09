// Dibujo propio para la tarjeta de la página principal.
export default function Miniatura() {
  return (
    <svg viewBox="0 0 320 240" aria-hidden="true" className="aspect-4/3 w-full" style={{ backgroundColor: '#141414' }}>
      <rect x="160" width="160" height="240" fill="#ff5a1f" />
      <g fill="none" strokeWidth="9" strokeLinecap="round">
        <g stroke="#ff5a1f" transform="translate(20 64)">
          <circle cx="30" cy="82" r="14" />
          <circle cx="90" cy="82" r="14" />
          <path d="M40 72 92 14M80 72 28 14" />
        </g>
        <path stroke="#141414" transform="translate(180 64)" d="M14 36v40M30 24v64M30 56h60M90 24v64M106 36v40" />
      </g>
      <path d="M24 34h112" stroke="#d9d8d2" strokeWidth="12" />
      <path d="M184 34h112" stroke="#141414" strokeWidth="12" />
    </svg>
  );
}
