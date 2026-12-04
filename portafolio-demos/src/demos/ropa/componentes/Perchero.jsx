import { useState } from 'react';
import { conMovimiento } from '../../../plantilla/utils/movimiento';
import { formatoPrecio } from '../../../plantilla/utils/formato';
import { prendas } from '../datos';
import { useVaiven } from '../utils/movimiento';
import Prenda from './Prenda';

// Cada prenda se mece un poco distinto, como en un perchero de verdad.
const pesos = [1, 0.7, 1.25, 0.85];

const flecha =
  'flex size-12 cursor-pointer items-center justify-center rounded-control border border-tinta text-2xl hover:bg-superficie active:bg-superficie aria-disabled:cursor-default aria-disabled:opacity-40 aria-disabled:hover:bg-transparent';

// Un perchero que la persona desliza. Cada prenda abre su detalle.
export default function Perchero({ onAbrir }) {
  const riel = useVaiven();
  const [extremo, setExtremo] = useState('inicio');

  const correr = (sentido) =>
    riel.current.scrollBy({ left: sentido * riel.current.clientWidth * 0.7, behavior: conMovimiento() ? 'smooth' : 'auto' });

  function alDeslizar(e) {
    const { scrollLeft, scrollWidth, clientWidth } = e.currentTarget;
    setExtremo(scrollLeft < 8 ? 'inicio' : scrollLeft > scrollWidth - clientWidth - 8 ? 'fin' : '');
  }

  return (
    <div className="mt-8 md:mt-12">
      <ul ref={riel} onScroll={alDeslizar} aria-label="Perchero de prendas" className="flex snap-x scroll-px-4 overflow-x-auto px-4 pb-4">
        {prendas.map((p, i) => (
          <li key={p.id} className="relative w-44 shrink-0 snap-start md:w-60" style={{ '--i': i, '--peso': pesos[i % pesos.length] }}>
            {/* El tubo: cada prenda trae su tramo y juntos forman la barra. */}
            <span aria-hidden="true" className="absolute inset-x-0 top-1 h-1.5 bg-(--color-laton)" />
            <button type="button" onClick={() => onAbrir(p)} className="colgado relative block w-full cursor-pointer -outline-offset-4">
              <span className="pendulo block">
                <Prenda prenda={p} vista="percha" decorativa inmediata={i < 5} principal={i === 0} />
              </span>
              {/* La etiqueta cuelga de un hilo y sigue a la prenda. */}
              <span className="etiqueta relative mx-3 mt-4 block border border-tinta bg-superficie px-2 py-2 before:absolute before:bottom-full before:left-1/2 before:h-4 before:w-px before:bg-tinta">
                <span className="block font-display text-base leading-tight font-titulo">{p.nombre}</span>
                <span className="block text-sm font-semibold tabular-nums">{formatoPrecio(p.precio)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="flex justify-center gap-3">
        <button type="button" onClick={() => correr(-1)} aria-label="Ver prendas anteriores" aria-disabled={extremo === 'inicio'} className={flecha}>
          <span aria-hidden="true">←</span>
        </button>
        <button type="button" onClick={() => correr(1)} aria-label="Ver más prendas" aria-disabled={extremo === 'fin'} className={flecha}>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
