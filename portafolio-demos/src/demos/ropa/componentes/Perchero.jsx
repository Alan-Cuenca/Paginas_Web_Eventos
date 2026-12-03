import { formatoPrecio } from '../../../plantilla/utils/formato';
import { prendas } from '../datos';
import Prenda from './Prenda';

// Un perchero que la persona desliza. Cada prenda abre su detalle.
export default function Perchero({ onAbrir }) {
  return (
    <ul
      aria-label="Perchero de prendas"
      className="mt-8 flex snap-x overflow-x-auto pb-4 md:mt-12"
    >
      {prendas.map((p) => (
        <li key={p.id} className="w-40 shrink-0 snap-start md:w-60">
          <button
            type="button"
            onClick={() => onAbrir(p)}
            className="group block w-full cursor-pointer -outline-offset-4"
          >
            {/* La prenda se balancea desde el gancho al pasar el cursor. */}
            <Prenda
              prenda={p}
              colgada
              className="origin-top transition-transform duration-300 group-hover:rotate-2 group-active:rotate-2 motion-reduce:transition-none motion-reduce:group-hover:rotate-0"
            />
            <span className="mx-2 block border border-tinta bg-superficie px-2 py-2">
              <span className="block font-display text-base leading-tight font-titulo">{p.nombre}</span>
              <span className="block text-sm font-semibold tabular-nums">{formatoPrecio(p.precio)}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
