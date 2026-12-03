import Catalogo from '../../../plantilla/Catalogo';
import Opcion from '../../../plantilla/Opcion';
import { formatoPrecio } from '../../../plantilla/utils/formato';
import { useParametro } from '../../../plantilla/utils/useParametro';
import { categorias, prendas, tallas, UNICA } from '../datos';
import Prenda from './Prenda';

const idsCategoria = categorias.map((c) => c.id);

// Toda la tarjeta se puede tocar; para el teclado y el lector de pantalla hay un solo botón.
function Tarjeta({ prenda, onAbrir }) {
  return (
    <article className="relative flex w-full flex-col text-center has-[button:focus-visible]:outline-3 has-[button:focus-visible]:outline-offset-2 has-[button:focus-visible]:outline-tinta">
      <div className="bg-superficie">
        <Prenda prenda={prenda} />
      </div>
      <h3 className="mt-3 font-display text-xl leading-tight font-titulo text-balance">
        <button type="button" onClick={() => onAbrir(prenda)} className="cursor-pointer after:absolute after:inset-0 focus-visible:outline-none active:text-accion">
          {prenda.nombre}
        </button>
      </h3>
      <p className="mt-auto pt-1 font-semibold tabular-nums">{formatoPrecio(prenda.precio)}</p>
      <ul className="mt-2 flex justify-center gap-2">
        {prenda.colores.map((c) => (
          <li key={c.nombre} className="size-3 border border-tinta" style={{ backgroundColor: c.hex }}>
            <span className="sr-only">Color {c.nombre}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function CatalogoRopa({ onAbrir }) {
  const [categoria, setCategoria] = useParametro('categoria', idsCategoria, 'todo');
  const [talla, setTalla] = useParametro('talla', tallas, '');

  const visibles = prendas.filter(
    (p) => (categoria === 'todo' || p.categoria === categoria) && (!talla || p.tallas.includes(talla) || p.tallas.includes(UNICA)),
  );

  const limpiar = () => {
    setCategoria('todo');
    setTalla('');
  };

  const aplicados = [
    categoria !== 'todo' && { texto: categorias.find((c) => c.id === categoria).nombre, quitar: () => setCategoria('todo') },
    talla && { texto: `Talla ${talla}`, quitar: () => setTalla('') },
  ].filter(Boolean);

  const controles = (
    <div className="flex flex-col items-center gap-4">
      <fieldset>
        <legend className="sr-only">Categoría</legend>
        <div className="flex flex-wrap justify-center gap-2">
          {categorias.map((c) => (
            <Opcion key={c.id} name="categoria" value={c.id} checked={categoria === c.id} onChange={() => setCategoria(c.id)}>
              {c.nombre}
            </Opcion>
          ))}
        </div>
      </fieldset>
      <label className="flex items-center gap-3 font-semibold">
        Mi talla
        <select
          name="talla"
          value={talla}
          onChange={(e) => setTalla(e.target.value)}
          className="min-h-11 min-w-32 rounded-control border border-borde bg-campo px-3 text-base text-tinta"
        >
          <option value="">Todas</option>
          {tallas.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>
    </div>
  );

  return (
    <Catalogo
      titulo="La colección"
      centrado
      controles={controles}
      items={visibles}
      nombres={['prenda', 'prendas']}
      aplicados={aplicados}
      onLimpiar={limpiar}
      claseRejilla="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-6"
      renderItem={(p) => <Tarjeta prenda={p} onAbrir={onAbrir} />}
    />
  );
}
