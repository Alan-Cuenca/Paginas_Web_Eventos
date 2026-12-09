import Seccion from '../../../plantilla/Seccion';
import { productos } from '../datos';

const destacados = productos
  .filter((p) => p.nuevo || p.destacado)
  .sort((a, b) => Number(Boolean(b.nuevo)) - Number(Boolean(a.nuevo)));

// Fila que avanza solo cuando la persona la desliza: no se mueve sola.
export default function Destacados({ titulo, renderItem }) {
  return (
    <Seccion id="destacados" titulo={titulo} tono="superficie">
      <ul className="relative flex snap-x scroll-px-1 gap-4 overflow-x-auto p-1 pb-4">
        {destacados.map((p) => (
          <li key={p.id} className="flex w-60 shrink-0 snap-start rounded-tarjeta bg-fondo p-2">
            {renderItem(p)}
          </li>
        ))}
      </ul>
    </Seccion>
  );
}
