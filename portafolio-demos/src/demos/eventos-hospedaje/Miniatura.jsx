// Dibujo propio para la tarjeta de la página principal.
export default function Miniatura() {
  return (
    <svg viewBox="0 0 320 240" aria-hidden="true" className="aspect-4/3 w-full" style={{ backgroundColor: '#4a2f7c' }}>
      <rect y="80" width="320" height="80" fill="#ffc56b" />
      <circle cx="226" cy="92" r="26" fill="#fff0d2" />
      <path d="M0 134 56 82 96 118 148 58 210 128 262 94 320 126V240H0Z" fill="#8a74b8" />
      <path d="M0 172Q80 128 160 158T320 150V240H0Z" fill="#1b1533" />
      <rect x="22" y="180" width="276" height="40" rx="9" fill="#f3f1f7" />
      <rect x="34" y="190" width="84" height="20" rx="5" fill="#e7e3f0" />
      <rect x="126" y="190" width="70" height="20" rx="5" fill="#e7e3f0" />
      <rect x="204" y="190" width="82" height="20" rx="5" fill="#4a2f7c" />
    </svg>
  );
}
