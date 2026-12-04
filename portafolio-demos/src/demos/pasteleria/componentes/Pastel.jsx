import { useEffect, useRef } from 'react';
import { conMovimiento } from '../../../plantilla/utils/movimiento';

// Dibujo del pastel que se está armando: cambia con los pisos, el sabor y la cobertura.
const pisosPorTamano = {
  1: [{ ancho: 200, alto: 100 }],
  2: [{ ancho: 214, alto: 78 }, { ancho: 144, alto: 68 }],
  3: [{ ancho: 224, alto: 64 }, { ancho: 164, alto: 58 }, { ancho: 106, alto: 52 }],
};

const BASE = 252;

// Borde superior de la cobertura, con gotas que bajan alternando largos.
function glaseado(x, y, ancho) {
  const gotas = Math.round(ancho / 28);
  const paso = ancho / gotas;
  let trazo = `M${x} ${y + 10} Q${x} ${y} ${x + 10} ${y} H${x + ancho - 10} Q${x + ancho} ${y} ${x + ancho} ${y + 10} V${y + 18}`;
  for (let i = 0; i < gotas; i += 1) {
    const fin = x + ancho - paso * (i + 1);
    const largo = i % 2 ? 44 : 28;
    trazo += ` Q${fin + paso / 2} ${y + largo} ${fin} ${y + 18}`;
  }
  return `${trazo} Z`;
}

// Al cambiar de sabor, el pastel se infla un momento, como recién horneado.
function useInflar(sabor) {
  const ref = useRef(null);
  const anterior = useRef(sabor);

  useEffect(() => {
    if (anterior.current === sabor) return;
    anterior.current = sabor;
    if (!conMovimiento()) return;
    ref.current.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(0.97, 1.09)' }, { transform: 'scale(1.02, 0.97)' }, { transform: 'scale(1)' }],
      { duration: 480, easing: 'ease-in-out' },
    );
  }, [sabor]);

  return ref;
}

export default function Pastel({ pisos, sabor, cobertura }) {
  const ref = useInflar(sabor.id);
  // Se calcula la altura de cada piso apilando desde el plato.
  const capas = pisosPorTamano[pisos].reduce((lista, medida) => {
    const abajo = lista.at(-1)?.y ?? BASE;
    return [...lista, { ...medida, x: 160 - medida.ancho / 2, y: abajo - medida.alto }];
  }, []);
  const cima = capas.at(-1).y;
  const texto = `Dibujo de un pastel de ${pisos} ${pisos === 1 ? 'piso' : 'pisos'}, sabor ${sabor.nombre.toLowerCase()}, con cobertura de ${cobertura.nombre.toLowerCase()}`;

  return (
    <svg viewBox="0 0 320 280" role="img" aria-label={texto} className="h-auto w-full">
      <ellipse cx="160" cy="258" rx="140" ry="12" fill="var(--color-campo)" stroke="var(--color-tinta)" strokeWidth="2.5" />
      <g ref={ref} style={{ transformOrigin: `160px ${BASE}px` }}>
        {capas.map((c, i) => (
          // La clave incluye los pisos: al cambiar de tamaño, el pastel se arma otra vez.
          <g key={`${pisos}-${i}`} className="piso" style={{ '--i': i }} stroke="var(--color-tinta)" strokeWidth="2.5" strokeLinejoin="round">
            <rect x={c.x} y={c.y} width={c.ancho} height={c.alto} rx="10" fill={sabor.hex} />
            <path d={`M${c.x + 2} ${c.y + c.alto * 0.7} H${c.x + c.ancho - 2}`} stroke={cobertura.hex} strokeWidth="7" />
            <path key={cobertura.id} className="chorreo" d={glaseado(c.x, c.y, c.ancho)} fill={cobertura.hex} />
          </g>
        ))}
        <g key={pisos} className="piso" style={{ '--i': pisos }} stroke="var(--color-tinta)" strokeWidth="2.5">
          <circle cx="160" cy={cima - 8} r="12" fill="var(--color-accion)" />
          <path d={`M160 ${cima - 20} q4 -16 18 -18`} fill="none" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}
