// Vista pequeña del elemento principal de cada demo, en sus colores.
const dibujos = {
  regla: ({ principal, fondo, detalle }) => (
    <>
      <rect x="24" y="26" width="190" height="14" rx="7" fill={detalle} />
      <rect x="24" y="48" width="130" height="14" rx="7" fill={detalle} />
      <rect y="88" width="320" height="74" fill={principal} />
      <rect x="130" y="88" width="60" height="74" rx="10" fill={fondo} />
      {[36, 37, 38, 39, 40].map((talla, i) => (
        <text key={talla} x={32 + i * 64} y="122" textAnchor="middle" fontSize="28" fontWeight="700" fill={i === 2 ? detalle : fondo}>
          {talla}
        </text>
      ))}
      <path
        d={Array.from({ length: 41 }, (_, i) => `M${i * 8} 162v-${i % 8 === 4 ? 22 : 9}`).join(' ')}
        stroke={fondo}
        strokeWidth="1.5"
      />
      <rect x="24" y="186" width="118" height="30" rx="9" fill={detalle} />
    </>
  ),
  perchero: ({ principal, detalle }) => (
    <>
      <path d="M0 58H320" stroke={detalle} strokeWidth="4" />
      {[58, 160, 262].map((x, i) => (
        <g key={x} transform={`translate(${x} 0)`} stroke={detalle} strokeWidth="2.5" strokeLinejoin="round">
          <path d="M0 80V70q10-3 9-11a9 9 0 0 0-18 0M0 80-26 94h52Z" fill="none" strokeLinecap="round" />
          <path
            d={['M-18 92-28 102-18 130-34 206H34L18 130 28 102 18 92Q0 116-18 92Z', 'M-22 92-46 106-50 150-30 154-24 132V196H24V132L30 154 50 150 46 106 22 92Q0 112-22 92Z', 'M-22 92H22L36 206H-36Z'][i]}
            fill={i === 1 ? '#ffffff' : principal}
          />
        </g>
      ))}
    </>
  ),
  pastel: ({ principal, detalle }) => (
    <g stroke={detalle} strokeWidth="3" strokeLinejoin="round">
      <ellipse cx="160" cy="204" rx="112" ry="10" fill="#ffffff" />
      <rect x="74" y="136" width="172" height="64" rx="10" fill="#ffe08f" />
      <rect x="104" y="80" width="112" height="56" rx="10" fill="#ffe08f" />
      <path d="M74 146q0-10 10-10h152q10 0 10 10v8q-14 28-29 0-14 18-29 0-14 28-28 0-15 18-29 0-14 28-28 0-15 18-29 0Z" fill={principal} />
      <path d="M104 90q0-10 10-10h92q10 0 10 10v8q-14 24-28 0-14 16-28 0-14 24-28 0-14 16-28 0Z" fill={principal} />
      <circle cx="160" cy="68" r="12" fill={principal} />
    </g>
  ),
};

export default function Miniatura({ miniatura }) {
  const Dibujo = dibujos[miniatura.dibujo];

  return (
    <svg viewBox="0 0 320 240" aria-hidden="true" className="aspect-4/3 w-full" style={{ backgroundColor: miniatura.fondo }}>
      <Dibujo {...miniatura} />
    </svg>
  );
}
