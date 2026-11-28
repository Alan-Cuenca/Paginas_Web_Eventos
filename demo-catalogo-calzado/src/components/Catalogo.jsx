import { categorias } from '../data/productos';
import { deCategoria, filtrar, tallasDe } from '../utils/useFiltros';
import Opcion from './Opcion';
import TarjetaProducto from './TarjetaProducto';

export default function Catalogo({ categoria, talla, cambiarCategoria, cambiarTalla }) {
  const enCategoria = deCategoria(categoria);
  const visibles = filtrar(categoria, talla);

  return (
    <section id="catalogo" aria-labelledby="titulo-catalogo" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20">
      <h2 id="titulo-catalogo" className="font-display text-5xl font-bold text-balance">
        Catálogo
      </h2>

      <div className="mt-6 flex flex-col gap-4 rounded-2xl bg-niebla p-4 md:flex-row md:items-end md:justify-between">
        <fieldset>
          <legend className="mb-2 font-semibold">Categoría</legend>
          <div className="flex flex-wrap gap-2">
            {categorias.map((c) => (
              <Opcion
                key={c.id}
                name="filtro-categoria"
                value={c.id}
                checked={categoria === c.id}
                onChange={() => cambiarCategoria(c.id)}
              >
                {c.nombre}
              </Opcion>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="filtro-talla" className="mb-2 block font-semibold">
            Talla
          </label>
          <select
            id="filtro-talla"
            name="talla"
            value={talla ?? ''}
            onChange={(e) => cambiarTalla(e.target.value ? Number(e.target.value) : null)}
            className="min-h-11 w-full rounded-xl border border-borde bg-white px-3 text-base text-tinta md:w-56"
          >
            <option value="">Todas las tallas</option>
            {tallasDe(enCategoria).map((t) => (
              <option key={t} value={t}>
                Talla {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p aria-live="polite" className="mt-4 text-tinta-suave">
        {visibles.length === 1 ? '1 modelo' : `${visibles.length} modelos`}
      </p>

      {visibles.length > 0 ? (
        <ul className="mt-4 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {visibles.map((p) => (
            // La clave incluye la talla filtrada para reiniciar la selección al cambiar el filtro.
            <li key={`${p.id}-${talla}`} id={`producto-${p.id}`} className="flex scroll-mt-32 *:w-full md:scroll-mt-20">
              <TarjetaProducto producto={p} tallaFiltrada={talla} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 rounded-2xl bg-niebla p-6 text-center">No hay modelos con ese filtro.</p>
      )}
    </section>
  );
}
