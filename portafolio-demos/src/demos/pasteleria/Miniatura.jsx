// Dibujo propio para la tarjeta de la página principal.
export default function Miniatura() {
  return (
    <svg viewBox="0 0 320 240" aria-hidden="true" className="aspect-4/3 w-full" style={{ backgroundColor: '#dcecd0' }}>
      <g stroke="#3b1f16" strokeWidth="3" strokeLinejoin="round">
        <ellipse cx="160" cy="204" rx="112" ry="10" fill="#fff" />
        <rect x="74" y="136" width="172" height="64" rx="10" fill="#ffe08f" />
        <rect x="104" y="80" width="112" height="56" rx="10" fill="#ffe08f" />
        <path d="M74 146q0-10 10-10h152q10 0 10 10v8q-14 28-29 0-14 18-29 0-14 28-28 0-15 18-29 0-14 28-28 0-15 18-29 0Z" fill="#ad124c" />
        <path d="M104 90q0-10 10-10h92q10 0 10 10v8q-14 24-28 0-14 16-28 0-14 24-28 0-14 16-28 0Z" fill="#ad124c" />
        <circle cx="160" cy="68" r="12" fill="#ad124c" />
      </g>
    </svg>
  );
}
