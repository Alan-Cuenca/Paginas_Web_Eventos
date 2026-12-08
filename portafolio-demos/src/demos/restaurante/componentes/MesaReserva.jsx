import { MAXIMO_PERSONAS } from '../datos';

const CENTRO = 200;
const RADIO_SILLA = 112;

// Dibujo propio: una mesa redonda vista desde arriba. Las sillas aparecen según las personas
// y en la terraza se abre un toldo y hay macetas. Una silla solo se anima cuando se agrega.
export default function MesaReserva({ personas, zona, descripcion }) {
  const sillas = Array.from({ length: Math.min(personas, MAXIMO_PERSONAS) }, (_, i) => {
    const grados = (360 / Math.min(personas, MAXIMO_PERSONAS)) * i - 90;
    const rad = (grados * Math.PI) / 180;
    return { i, x: CENTRO + RADIO_SILLA * Math.cos(rad), y: 170 + RADIO_SILLA * Math.sin(rad), grados: grados + 90 };
  });
  const terraza = zona === 'terraza';

  return (
    <svg viewBox="0 0 400 340" role="img" aria-label={descripcion} className="h-auto w-full">
      <rect width="400" height="340" rx="22" fill={terraza ? '#dfe8cf' : 'var(--color-mantel)'} />
      {terraza && (
        <g>
          {[
            [44, 292],
            [356, 292],
            [356, 60],
          ].map(([x, y]) => (
            <g key={x + y}>
              <circle cx={x} cy={y} r="24" fill="var(--color-barro)" />
              <circle cx={x} cy={y} r="17" fill="var(--color-aji)" />
            </g>
          ))}
          <g className="sombrilla" key="toldo" style={{ transformOrigin: '50% 0' }}>
            {Array.from({ length: 10 }, (_, k) => (
              <rect key={k} x={k * 40} y="0" width="40" height="22" fill={k % 2 ? '#ffffff' : 'var(--color-accion)'} />
            ))}
          </g>
        </g>
      )}
      {/* Mesa */}
      <circle cx={CENTRO} cy="170" r="74" fill="var(--color-campo)" />
      <circle cx={CENTRO} cy="170" r="62" fill="none" stroke="var(--color-superficie)" strokeWidth="4" />
      <circle cx={CENTRO} cy="170" r="14" fill="var(--color-barro)" />
      {sillas.map((s) => (
        <g key={s.i} transform={`translate(${s.x} ${s.y}) rotate(${s.grados})`}>
          <g className="silla" style={{ '--i': s.i }}>
            <rect x="-18" y="-15" width="36" height="30" rx="9" fill="var(--color-cafe)" />
            <rect x="-18" y="9" width="36" height="8" rx="4" fill="#4a2c18" />
          </g>
        </g>
      ))}
      {sillas.map((s) => (
        <circle
          key={`plato-${s.i}`}
          cx={CENTRO + (s.x - CENTRO) * 0.5}
          cy={170 + (s.y - 170) * 0.5}
          r="9"
          fill="var(--color-superficie)"
          stroke="#cdbd94"
          strokeWidth="2"
        />
      ))}
    </svg>
  );
}
