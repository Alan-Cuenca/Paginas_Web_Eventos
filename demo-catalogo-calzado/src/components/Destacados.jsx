import { productos } from '../data/productos';
import TarjetaCompacta from './TarjetaCompacta';

const destacados = productos
  .filter((p) => p.nuevo || p.destacado)
  .sort((a, b) => Number(Boolean(b.nuevo)) - Number(Boolean(a.nuevo)));

// Fila que avanza solo cuando la persona la desliza: no se mueve sola.
export default function Destacados({ onAbrir }) {
  return (
    <section aria-labelledby="titulo-destacados" className="bg-niebla">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20">
        <h2 id="titulo-destacados" className="font-display text-5xl font-bold text-balance">
          Lo nuevo y destacado
        </h2>
        <ul className="relative mt-6 flex snap-x scroll-px-1 gap-4 overflow-x-auto p-1 pb-4">
          {destacados.map((p) => (
            <li key={p.id} className="flex w-60 shrink-0 snap-start rounded-2xl bg-fondo p-2">
              <TarjetaCompacta producto={p} onAbrir={onAbrir} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
