// Dibujo propio para la tarjeta de la página principal.
const diente =
  'M20 8c5 0 7 3 12 3s7-3 12-3c8 0 12 6 12 14 0 7-4 10-5 17-1 8-2 17-7 17s-4-15-12-15-7 15-12 15-6-9-7-17c-1-7-5-10-5-17 0-8 4-14 12-14Z';

export default function Miniatura() {
  return (
    <svg viewBox="0 0 320 240" aria-hidden="true" className="aspect-4/3 w-full" style={{ backgroundColor: '#eaf4f4' }}>
      <path d={diente} transform="translate(24 50) scale(1.7)" fill="#fff" stroke="#0f6e75" strokeWidth="2.5" />
      <rect x="168" y="34" width="128" height="172" rx="16" fill="#fff" />
      <rect x="184" y="52" width="74" height="12" rx="5" fill="#10343c" />
      {[78, 108].map((y) => (
        <rect key={y} x="184" y={y} width="96" height="20" rx="8" fill="#eaf4f4" />
      ))}
      <rect x="184" y="138" width="44" height="20" rx="8" fill="#ffcdb8" />
      <rect x="236" y="138" width="44" height="20" rx="8" fill="#eaf4f4" />
      <rect x="184" y="170" width="96" height="22" rx="9" fill="#0f6e75" />
    </svg>
  );
}
