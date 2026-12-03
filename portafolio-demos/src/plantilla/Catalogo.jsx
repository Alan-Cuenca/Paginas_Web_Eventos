import Filtros from './Filtros';
import Seccion from './Seccion';

// Lista de ítems con filtros opcionales: conteo, filtros activos y estado vacío.
// Cada demo decide cómo se dibuja cada ítem con "renderItem".
export default function Catalogo({
  id = 'catalogo',
  titulo,
  intro,
  tono,
  centrado = false,
  filtros,
  estiloFiltros,
  items,
  nombres = ['producto', 'productos'],
  renderItem,
  claseRejilla = 'grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4',
}) {
  const lista = items ?? filtros.visibles;

  return (
    <Seccion id={id} titulo={titulo} intro={intro} tono={tono} centrado={centrado}>
      {filtros && (
        <>
          <Filtros filtros={filtros} estilo={estiloFiltros} prefijo={id} />
          <div className={`my-4 flex flex-wrap items-center gap-2 ${centrado ? 'justify-center' : ''}`}>
            <p aria-live="polite" className="mr-2 tabular-nums opacity-80">
              {lista.length} {lista.length === 1 ? nombres[0] : nombres[1]}
            </p>
            {filtros.aplicados.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={f.quitar}
                aria-label={`Quitar filtro ${f.texto}`}
                className="flex min-h-11 max-w-full cursor-pointer items-center gap-2 rounded-control border border-current px-4 text-sm font-semibold hover:bg-current/10 active:bg-current/10"
              >
                <span className="truncate">{f.texto}</span>
                <span aria-hidden="true">✕</span>
              </button>
            ))}
            {filtros.aplicados.length > 1 && (
              <button
                type="button"
                onClick={filtros.limpiar}
                className="min-h-11 cursor-pointer rounded-control px-2 text-sm font-semibold underline"
              >
                Quitar todos
              </button>
            )}
          </div>
        </>
      )}

      {lista.length > 0 ? (
        <ul className={claseRejilla}>
          {lista.map((item) => (
            <li key={item.id} className="flex min-w-0">
              {renderItem(item)}
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-tarjeta bg-campo p-6 text-center text-tinta">
          <p>No encontramos {nombres[1]} con esos filtros.</p>
          <button
            type="button"
            onClick={filtros?.limpiar}
            className="mt-4 min-h-11 cursor-pointer rounded-control bg-accion px-6 font-bold text-sobre-accion hover:bg-accion-hover active:bg-accion-hover"
          >
            Ver todo
          </button>
        </div>
      )}
    </Seccion>
  );
}
