// Dibujo propio para la tarjeta de la página principal.
const lineas = [112, 140, 168, 196];

export default function Miniatura() {
  return (
    <svg viewBox="0 0 320 240" aria-hidden="true" className="aspect-4/3 w-full" style={{ backgroundColor: '#17402f' }}>
      <rect x="48" y="22" width="224" height="218" rx="6" fill="#fff" />
      <rect x="58" y="32" width="204" height="208" fill="none" stroke="#17402f" strokeWidth="1.5" />
      <rect x="112" y="50" width="96" height="14" rx="4" fill="#17402f" />
      <rect x="76" y="80" width="168" height="16" rx="4" fill="#f2b134" />
      {lineas.map((y, i) => (
        <g key={y}>
          <rect x="76" y={y} width={70 + (i % 2) * 22} height="9" rx="3" fill="#17251f" />
          <path d={`M${154 + (i % 2) * 22} ${y + 8}H214`} stroke="#637a6b" strokeWidth="3" strokeDasharray="1 7" strokeLinecap="round" />
          <rect x="220" y={y} width="24" height="9" rx="3" fill="#b3401f" />
        </g>
      ))}
    </svg>
  );
}
