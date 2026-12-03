// Sección de catálogo: controles de filtro, conteo, filtros activos, lista y estado vacío.
// Cada demo pone sus controles y dibuja sus propios productos con "renderItem".
export default function Catalogo({
  id = 'catalogo',
  titulo,
  intro,
  controles,
  items,
  nombres = ['producto', 'productos'],
  aplicados = [],
  onLimpiar,
  renderItem,
  claseRejilla = 'grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4',
  centrado = false,
}) {
  const idTitulo = `titulo-${id}`;

  return (
    <section id={id} aria-labelledby={idTitulo} className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20">
      <div className={centrado ? 'text-center' : ''}>
        <h2 id={idTitulo} className="titulo-seccion">
          {titulo}
        </h2>
        {intro && <p className={`mt-2 max-w-prose text-tinta-suave ${centrado ? 'mx-auto' : ''}`}>{intro}</p>}
      </div>

      {controles && <div className="mt-6">{controles}</div>}

      <div className={`mt-4 flex flex-wrap items-center gap-2 ${centrado ? 'justify-center' : ''}`}>
        <p aria-live="polite" className="mr-2 text-tinta-suave tabular-nums">
          {items.length} {items.length === 1 ? nombres[0] : nombres[1]}
        </p>
        {aplicados.map((f) => (
          <button
            key={f.texto}
            type="button"
            onClick={f.quitar}
            aria-label={`Quitar filtro ${f.texto}`}
            className="flex min-h-11 max-w-full cursor-pointer items-center gap-2 rounded-full border border-borde px-4 text-sm font-semibold hover:bg-superficie active:bg-superficie"
          >
            <span className="truncate">{f.texto}</span>
            <span aria-hidden="true">✕</span>
          </button>
        ))}
        {aplicados.length > 1 && (
          <button
            type="button"
            onClick={onLimpiar}
            className="min-h-11 cursor-pointer rounded-control px-2 text-sm font-semibold underline hover:bg-superficie active:bg-superficie"
          >
            Quitar todos
          </button>
        )}
      </div>

      {items.length > 0 ? (
        <ul className={`mt-4 ${claseRejilla}`}>
          {items.map((item) => (
            <li key={item.id} className="flex min-w-0">
              {renderItem(item)}
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 rounded-tarjeta bg-superficie p-6 text-center">
          <p>No encontramos {nombres[1]} con esos filtros.</p>
          <button
            type="button"
            onClick={onLimpiar}
            className="mt-4 min-h-11 cursor-pointer rounded-control bg-accion px-6 font-bold text-sobre-accion hover:bg-accion-hover active:bg-accion-hover"
          >
            Ver todo el catálogo
          </button>
        </div>
      )}
    </section>
  );
}
