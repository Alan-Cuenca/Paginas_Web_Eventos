import { almuerzoElegido } from '../datos';

// Dibujo propio: el almuerzo visto desde arriba. Cada pieza se vuelve a montar cuando cambia
// la opción (por la "key"), y así se sirve de nuevo sobre el plato.

function Segundo({ id }) {
  if (id === 'trucha') {
    return (
      <g>
        <path d="M70 180q50-46 118-18l30-18v66l-30-16q-70 28-118-14Z" fill="#b9c2c4" />
        <path d="M84 178q50-26 104-12" fill="none" stroke="#8d989b" strokeWidth="3" strokeLinecap="round" />
        <circle cx="92" cy="176" r="4" fill="#2a1d17" />
        <circle cx="190" cy="228" r="20" fill="#f6dd62" />
        <path d="M190 210v36M172 228h36" stroke="#e2c443" strokeWidth="2" />
        {[
          [102, 232],
          [128, 238],
          [152, 244],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="11" fill="#e8b94a" />
        ))}
        <path d="M120 128q18-18 34 0-16 14-34 0Zm22-10q16-18 32 2-18 12-32-2Z" fill="var(--color-aji)" />
      </g>
    );
  }
  if (id === 'quinua') {
    return (
      <g>
        <path d="M84 196q-6-56 52-60 62-2 70 46-8 50-58 52-56 2-64-38Z" fill="#e5d3a3" />
        {[
          [110, 168],
          [142, 156],
          [176, 176],
          [124, 206],
          [160, 210],
        ].map(([x, y]) => (
          <rect key={x} x={x} y={y} width="22" height="22" rx="4" fill="var(--color-barro)" />
        ))}
        <path d="M96 152q22-26 44-4-22 18-44 4Zm70 40q26-16 44 6-26 16-44-6Z" fill="var(--color-aji)" />
        <circle cx="138" cy="190" r="9" fill="#f3b63c" />
      </g>
    );
  }
  // Seco de pollo
  return (
    <g>
      <path d="M92 182q-8-46 40-52 54-6 62 38-4 52-56 48-40-2-46-34Z" fill="#f3d36a" />
      <path d="M104 160q34-34 82-10 22 36-22 62-46 14-62-14-6-18 2-38Z" fill="#8a4a24" />
      <circle cx="202" cy="210" r="14" fill="#f6efe0" />
      <circle cx="202" cy="210" r="8" fill="#8a4a24" />
      {[
        [118, 238],
        [146, 246],
        [174, 240],
      ].map(([x, y]) => (
        <ellipse key={x} cx={x} cy={y} rx="14" ry="9" fill="#d9822b" />
      ))}
    </g>
  );
}

function Postre({ id, hex }) {
  if (id === 'higos') {
    return (
      <g>
        <ellipse cx="308" cy="292" rx="17" ry="13" fill={hex} />
        <ellipse cx="338" cy="296" rx="17" ry="13" fill={hex} />
        <path d="M296 292h24M326 296h24" stroke="#d96b86" strokeWidth="4" strokeLinecap="round" />
        <circle cx="322" cy="276" r="7" fill="#f6efe0" />
      </g>
    );
  }
  if (id === 'mousse') {
    return (
      <g>
        <circle cx="322" cy="292" r="24" fill={hex} />
        <circle cx="322" cy="292" r="12" fill="#fff3c4" />
        <circle cx="322" cy="292" r="4" fill="var(--color-aji)" />
      </g>
    );
  }
  return (
    <g>
      <path d="M298 310l26-44q22 8 20 44Z" fill={hex} />
      <path d="M298 310l26-44" stroke="#c9972f" strokeWidth="3" />
      <circle cx="338" cy="304" r="4" fill="#f6efe0" />
    </g>
  );
}

export default function Plato({ valores, descripcion }) {
  const { sopa, segundo, jugo, postre } = almuerzoElegido(valores);

  return (
    <svg viewBox="0 0 400 340" role="img" aria-label={descripcion} className="h-auto w-full">
      <rect width="400" height="340" rx="22" fill="var(--color-mantel)" />
      <path d="M0 40h400M0 300h400" stroke="var(--color-barro)" strokeWidth="2" opacity=".25" />
      {/* Plato del segundo */}
      <circle cx="150" cy="190" r="118" fill="var(--color-campo)" />
      <circle cx="150" cy="190" r="96" fill="none" stroke="#e6dcc3" strokeWidth="5" />
      <g className="servido" key={segundo.id}>
        <Segundo id={segundo.id} />
      </g>
      {/* Cuenco de la sopa */}
      <circle cx="318" cy="84" r="62" fill="var(--color-barro)" />
      <circle cx="318" cy="84" r="50" fill="#a94d29" />
      <g className="servido" key={sopa.id}>
        <circle cx="318" cy="84" r="44" fill={sopa.hex} />
        <circle cx="304" cy="76" r="5" fill="var(--color-aji)" />
        <circle cx="326" cy="96" r="4" fill="var(--color-aji)" />
        <circle cx="332" cy="72" r="3.5" fill="#f6efe0" />
      </g>
      {/* Vaso del jugo, visto desde arriba */}
      <circle cx="338" cy="190" r="36" fill="var(--color-campo)" opacity=".9" />
      <g className="servido" key={jugo.id}>
        <circle cx="338" cy="190" r="29" fill={jugo.hex} />
        <path d="M338 190l18-34" stroke="var(--color-aji)" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* Plato del postre */}
      <circle cx="322" cy="292" r="42" fill="var(--color-campo)" />
      <g className="servido" key={postre.id}>
        <Postre id={postre.id} hex={postre.hex} />
      </g>
      {/* Cuchara */}
      <g stroke="#cfc6b0" strokeWidth="6" strokeLinecap="round" fill="none">
        <path d="M262 150v-34" />
      </g>
      <ellipse cx="262" cy="166" rx="9" ry="14" fill="#cfc6b0" />
    </svg>
  );
}
