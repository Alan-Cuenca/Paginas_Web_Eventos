// El pie sobre la hoja, visto desde arriba, con el talón contra la pared.
// Cada grupo exterior coloca según la medida; el interior queda libre para la demostración.
const PARED = 18;
const PX = 9.6; // unidades del dibujo por centímetro
const REFERENCIA = 28; // el pie está dibujado con este largo

const marcas = Array.from({ length: 32 }, (_, i) => i + 1);
const centimetros = new Intl.NumberFormat('es-EC', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

// [centro x, centro y, radio x, radio y], del dedo gordo al meñique.
const dedos = [
  [241, -26, 27.8, 16],
  [240, 3, 18, 10],
  [232, 20, 15, 8],
  [222, 33, 12, 7],
  [209, 43, 10, 6],
];

export default function DibujoPie({ cm, vacio, vuelta }) {
  const largo = cm * PX;
  const enPunta = { transform: `translateX(${PARED + largo}px)` };
  const texto = vacio ? '¿cm?' : `${centimetros.format(cm)} cm`;

  return (
    <svg
      // La clave reinicia la demostración cada vez que se pide.
      key={vuelta}
      viewBox="0 0 340 192"
      role="img"
      aria-label={`Un pie sobre una hoja, con el talón contra la pared${vacio ? '' : `: ${texto}`}.`}
      className={`dibujo-pie block w-full ${vuelta ? 'demostracion' : ''}`}
    >
      <rect x={PARED} y="14" width="310" height="132" rx="3" className="fill-campo stroke-borde" />
      <rect width={PARED} height="192" className="fill-tinta" />
      <path d="M0 24 18 6M0 56 18 38M0 88 18 70M0 120 18 102M0 152 18 134M0 184 18 166" className="stroke-campo opacity-40" strokeWidth="2" />

      <g className="se-ajusta" style={{ transform: `translate(${PARED}px, 80px) scale(${cm / REFERENCIA})` }}>
        <g className="pie-apoya fill-(--color-chispa)" opacity={vacio && !vuelta ? 0.35 : 1}>
          <path d="M0 0C0-24 16-34 46-34C84-34 108-28 140-36C166-44 190-48 206-42C220-36 224-18 221 0C218 22 210 36 190 40C172 44 158 40 140 34C112 24 84 34 46 34C16 34 0 24 0 0Z" />
          {dedos.map(([x, y, rx, ry]) => (
            <ellipse key={y} cx={x} cy={y} rx={rx} ry={ry} />
          ))}
        </g>
      </g>

      <rect x={PARED} y="158" width="310" height="34" className="fill-acento" />
      {marcas.map((n) => (
        <path key={n} d={`M${PARED + n * PX} 158v${n % 5 ? 6 : 12}`} className="stroke-tinta" />
      ))}
      {marcas
        .filter((n) => n % 5 === 0)
        .map((n) => (
          <text key={n} x={PARED + n * PX} y="187" textAnchor="middle" fontSize="14" className="fill-tinta font-display font-semibold">
            {n}
          </text>
        ))}

      <g className="se-ajusta" style={{ transform: `scaleX(${largo / 310})`, transformOrigin: `${PARED}px 0` }}>
        <rect x={PARED} y="154" width="310" height="6" className="cinta-estira fill-tinta" style={{ transformOrigin: `${PARED}px 0` }} />
      </g>

      <g className="se-ajusta" style={enPunta}>
        <g className="lapiz-marca">
          <path d="M0 20V156" className="stroke-tinta" strokeWidth="2" strokeDasharray="4 4" />
          <path d="M0 20-6 11V1H6V11Z" className="fill-acento stroke-tinta" strokeWidth="1.5" strokeLinejoin="round" />
        </g>
        <g className="medida-sale">
          <rect x="-34" y="130" width="68" height="23" rx="11.5" className="fill-tinta" />
          <text y="147" textAnchor="middle" fontSize="15" className="fill-campo font-display font-semibold tabular-nums">
            {texto}
          </text>
        </g>
      </g>
    </svg>
  );
}
