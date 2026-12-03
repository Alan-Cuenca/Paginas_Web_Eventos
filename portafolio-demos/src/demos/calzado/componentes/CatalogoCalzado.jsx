import Catalogo from '../../../plantilla/Catalogo';
import Opcion from '../../../plantilla/Opcion';
import { categorias, tipos } from '../datos';
import { deCategoria, filtrar, tallasDe } from '../utils/useFiltros';
import TarjetaCompacta from './TarjetaCompacta';

const estiloCampo = 'min-h-11 w-full rounded-control border border-borde bg-campo px-3 text-base text-tinta';

export default function CatalogoCalzado({ filtros, onAbrir }) {
  const { categoria, talla, tipo, busqueda } = filtros;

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

  const controles = (
    <div className="space-y-4 rounded-tarjeta bg-superficie p-4">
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
  );

  return (
    <Catalogo
      titulo="Catálogo"
      controles={controles}
      items={filtrar(filtros)}
      nombres={['modelo', 'modelos']}
      aplicados={aplicados}
      onLimpiar={filtros.limpiar}
      renderItem={(p) => <TarjetaCompacta producto={p} onAbrir={onAbrir} />}
    />
  );
}
