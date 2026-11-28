import { categorias, tipos } from '../data/productos';
import { deCategoria, filtrar, tallasDe } from '../utils/useFiltros';
import Opcion from './Opcion';
import TarjetaCompacta from './TarjetaCompacta';

const estiloCampo = 'min-h-11 w-full rounded-xl border border-borde bg-white px-3 text-base text-tinta';

export default function Catalogo({ filtros, onAbrir }) {
  const { categoria, talla, tipo, busqueda } = filtros;
  const visibles = filtrar(filtros);

  // Filtros activos, cada uno con su botón para quitarlo.
  const aplicados = [
    categoria !== 'todos' && {
      texto: categorias.find((c) => c.id === categoria).nombre,
      quitar: () => filtros.cambiarCategoria('todos'),
    },
    tipo !== 'todos' && { texto: tipos.find((t) => t.id === tipo).nombre, quitar: () => filtros.cambiarTipo('todos') },
    talla && { texto: `Talla ${talla}`, quitar: () => filtros.cambiarTalla(null) },
    busqueda.trim() && { texto: `“${busqueda.trim()}”`, quitar: () => filtros.cambiarBusqueda('') },
  ].filter(Boolean);

  return (
    <section id="catalogo" aria-labelledby="titulo-catalogo" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20">
      <h2 id="titulo-catalogo" className="font-display text-5xl font-bold text-balance">
        Catálogo
      </h2>

      <div className="mt-6 space-y-4 rounded-2xl bg-niebla p-4">
        <div>
          <label htmlFor="buscar" className="mb-2 block font-semibold">
            Buscar por nombre o color
          </label>
          <input
            id="buscar"
            name="q"
            type="search"
            autoComplete="off"
            enterKeyHint="search"
            maxLength={60}
            value={busqueda}
            onChange={(e) => filtros.cambiarBusqueda(e.target.value)}
            placeholder="Ejemplo: bota café…"
            className={`${estiloCampo} scroll-mt-48 md:scroll-mt-32`}
          />
        </div>

        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <fieldset>
            <legend className="mb-2 font-semibold">Categoría</legend>
            <div className="flex flex-wrap gap-2">
              {categorias.map((c) => (
                <Opcion
                  key={c.id}
                  name="filtro-categoria"
                  value={c.id}
                  checked={categoria === c.id}
                  onChange={() => filtros.cambiarCategoria(c.id)}
                >
                  {c.nombre}
                </Opcion>
              ))}
            </div>
          </fieldset>

          <div className="grid grid-cols-2 gap-2 md:w-96">
            <div>
              <label htmlFor="filtro-tipo" className="mb-2 block font-semibold">
                Tipo
              </label>
              <select
                id="filtro-tipo"
                name="tipo"
                value={tipo}
                onChange={(e) => filtros.cambiarTipo(e.target.value)}
                className={estiloCampo}
              >
                {tipos.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.nombre}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="filtro-talla" className="mb-2 block font-semibold">
                Talla
              </label>
              <select
                id="filtro-talla"
                name="talla"
                value={talla ?? ''}
                onChange={(e) => filtros.cambiarTalla(e.target.value ? Number(e.target.value) : null)}
                className={estiloCampo}
              >
                <option value="">Todas</option>
                {tallasDe(deCategoria(categoria)).map((t) => (
                  <option key={t} value={t}>
                    Talla {t}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <p aria-live="polite" className="mr-2 text-tinta-suave tabular-nums">
          {visibles.length === 1 ? '1 modelo' : `${visibles.length} modelos`}
        </p>
        {aplicados.map((f) => (
          <button
            key={f.texto}
            type="button"
            onClick={f.quitar}
            aria-label={`Quitar filtro ${f.texto}`}
            className="flex min-h-11 max-w-full cursor-pointer items-center gap-2 rounded-full border border-borde px-4 text-sm font-semibold hover:bg-niebla active:bg-niebla"
          >
            <span className="truncate">{f.texto}</span>
            <span aria-hidden="true">✕</span>
          </button>
        ))}
        {aplicados.length > 1 && (
          <button
            type="button"
            onClick={filtros.limpiar}
            className="min-h-11 cursor-pointer rounded-xl px-2 text-sm font-semibold underline hover:bg-niebla active:bg-niebla"
          >
            Quitar todos
          </button>
        )}
      </div>

      {visibles.length > 0 ? (
        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          {visibles.map((p) => (
            <li key={p.id} className="flex">
              <TarjetaCompacta producto={p} onAbrir={onAbrir} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 rounded-2xl bg-niebla p-6 text-center">
          <p>No encontramos modelos con esos filtros.</p>
          <button
            type="button"
            onClick={filtros.limpiar}
            className="mt-4 min-h-11 cursor-pointer rounded-xl bg-tinta px-6 font-bold text-white hover:bg-tinta-suave active:bg-tinta-suave"
          >
            Ver todo el catálogo
          </button>
        </div>
      )}
    </section>
  );
}
