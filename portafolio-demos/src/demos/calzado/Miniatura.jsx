// Dibujo propio para la tarjeta de la página principal.
const marcas = Array.from({ length: 41 }, (_, i) => `M${i * 8} 162v-${i % 8 === 4 ? 22 : 9}`).join(' ');

export default function Miniatura() {
  return (
    <svg viewBox="0 0 320 240" aria-hidden="true" className="aspect-4/3 w-full" style={{ backgroundColor: '#14213d' }}>
      <rect x="24" y="26" width="190" height="14" rx="7" fill="#fff" />
      <rect x="24" y="48" width="130" height="14" rx="7" fill="#fff" />
      <rect y="88" width="320" height="74" fill="#ffd23f" />
      <rect x="130" y="88" width="60" height="74" rx="10" fill="#14213d" />
      {[36, 37, 38, 39, 40].map((talla, i) => (
        <text key={talla} x={32 + i * 64} y="122" textAnchor="middle" fontSize="28" fontWeight="700" fill={i === 2 ? '#fff' : '#14213d'}>
          {talla}
        </text>
      ))}
      <path d={marcas} stroke="#14213d" strokeWidth="1.5" />
      <rect x="24" y="186" width="118" height="30" rx="9" fill="#fff" />
    </svg>
  );
}
