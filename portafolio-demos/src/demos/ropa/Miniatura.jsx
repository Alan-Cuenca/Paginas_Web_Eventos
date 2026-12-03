// Dibujo propio para la tarjeta de la página principal.
const prendas = [
  'M-18 92-28 102-18 130-34 206H34L18 130 28 102 18 92Q0 116-18 92Z',
  'M-22 92-46 106-50 150-30 154-24 132V196H24V132L30 154 50 150 46 106 22 92Q0 112-22 92Z',
  'M-22 92H22L36 206H-36Z',
];

export default function Miniatura() {
  return (
    <svg viewBox="0 0 320 240" aria-hidden="true" className="aspect-4/3 w-full" style={{ backgroundColor: '#f6dde2' }}>
      <path d="M0 58H320" stroke="#3d0f26" strokeWidth="4" />
      {[58, 160, 262].map((x, i) => (
        <g key={x} transform={`translate(${x} 0)`} stroke="#3d0f26" strokeWidth="2.5" strokeLinejoin="round">
          <path d="M0 80V70q10-3 9-11a9 9 0 0 0-18 0M0 80-26 94h52Z" fill="none" strokeLinecap="round" />
          <path d={prendas[i]} fill={i === 1 ? '#fff' : '#9e0e39'} />
        </g>
      ))}
    </svg>
  );
}
