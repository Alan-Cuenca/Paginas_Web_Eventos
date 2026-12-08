// Dibujo propio para la tarjeta de la página principal: una cazuela con vapor.
export default function Miniatura() {
  return (
    <svg viewBox="0 0 320 240" aria-hidden="true" className="aspect-4/3 w-full" style={{ backgroundColor: '#f6ecd6' }}>
      <ellipse cx="160" cy="206" rx="104" ry="12" fill="#2a1d17" opacity=".14" />
      <path d="M62 120h196q-6 78-56 88h-84q-50-10-56-88Z" fill="#c9623a" />
      <ellipse cx="160" cy="120" rx="98" ry="19" fill="#a94d29" />
      <ellipse cx="160" cy="118" rx="84" ry="13" fill="#f3b63c" />
      <rect x="36" y="112" width="30" height="12" rx="6" fill="#c9623a" />
      <rect x="254" y="112" width="30" height="12" rx="6" fill="#c9623a" />
      <g fill="none" stroke="#2a1d17" strokeWidth="5" strokeLinecap="round" opacity=".35">
        <path d="M128 92q-12-14 0-28t0-24" />
        <path d="M160 94q12-16 0-30t0-26" />
        <path d="M192 92q-12-14 0-28t0-24" />
      </g>
    </svg>
  );
}
