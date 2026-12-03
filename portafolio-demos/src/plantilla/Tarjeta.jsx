import { formatoPrecio } from './utils/formato';

const precio = (item) => `${item.desde ? 'desde ' : ''}${formatoPrecio(item.precio)}`;

function Colores({ colores }) {
  if (!colores) return null;
  return (
    <ul className="flex gap-1.5">
      {colores.map((c) => (
        <li key={c.nombre} className="size-3 rounded-full border border-borde" style={{ backgroundColor: c.hex }}>
          <span className="sr-only">Color {c.nombre}</span>
        </li>
      ))}
    </ul>
  );
}

// Toda la tarjeta se puede tocar; para el teclado y el lector de pantalla hay un solo botón.
function Producto({ item, media, etiqueta, onAbrir, centrado }) {
  return (
    <article
      className={`relative flex w-full flex-col gap-2 rounded-tarjeta has-[button:focus-visible]:outline-3 has-[button:focus-visible]:outline-offset-2 has-[button:focus-visible]:outline-(--foco,var(--color-tinta)) ${centrado ? 'items-center text-center' : ''}`}
    >
      <div className="w-full overflow-hidden rounded-tarjeta bg-superficie">{media}</div>
      {etiqueta && (
        <p className="absolute top-2 left-2 rounded-full bg-accion px-3 py-1 text-sm font-semibold text-sobre-accion">{etiqueta}</p>
      )}
      <h3 className="font-display text-xl leading-tight font-titulo text-balance">
        <button
          type="button"
          onClick={() => onAbrir(item)}
          className={`cursor-pointer after:absolute after:inset-0 focus-visible:outline-none active:text-tinta-suave ${centrado ? '' : 'text-left'}`}
        >
          {item.nombre}
        </button>
      </h3>
      <div className={`mt-auto flex flex-wrap items-center gap-2 ${centrado ? 'flex-col' : 'justify-between'}`}>
        <p className="font-display text-2xl leading-none font-titulo tabular-nums">{precio(item)}</p>
        <Colores colores={item.colores} />
      </div>
    </article>
  );
}

// Fila: imagen a un lado, datos y acción al otro.
function Fila({ item, media, accion }) {
  return (
    <article className="flex w-full gap-3 rounded-tarjeta bg-campo p-3 text-tinta [--foco:var(--color-tinta)]">
      {media && <div className="w-24 shrink-0 self-start overflow-hidden rounded-tarjeta sm:w-32">{media}</div>}
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="font-display text-lg leading-snug font-titulo text-balance">{item.nombre}</h3>
        <p className="text-sm text-tinta-suave">{item.descripcion}</p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-2 pt-2">
          <p>
            <span className="block text-xl font-bold tabular-nums">{precio(item)}</span>
            <span className="block text-sm text-tinta-suave">{item.unidad}</span>
          </p>
          {accion}
        </div>
      </div>
    </article>
  );
}

// Línea de carta o pizarra: nombre, puntos guía y precio.
function Linea({ item, etiqueta }) {
  return (
    <article className="w-full">
      <div className="flex items-baseline gap-2">
        <h3 className="min-w-0 font-display text-lg leading-snug font-titulo">{item.nombre}</h3>
        <span aria-hidden="true" className="min-w-4 flex-1 border-b-2 border-dotted border-current opacity-40" />
        <p className="text-lg font-bold whitespace-nowrap tabular-nums">{precio(item)}</p>
      </div>
      {(item.descripcion || item.unidad) && (
        <p className="mt-1 max-w-prose text-sm opacity-80">{[item.descripcion, item.unidad].filter(Boolean).join(' ')}</p>
      )}
      {etiqueta && <p className="mt-1 inline-block rounded-full border border-current px-2 text-sm font-semibold">{etiqueta}</p>}
    </article>
  );
}

function Servicio({ item, media, accion }) {
  return (
    <article className="flex w-full flex-col rounded-tarjeta bg-campo p-5 text-tinta [--foco:var(--color-tinta)]">
      {media}
      <h3 className="mt-3 font-display text-xl leading-snug font-titulo">{item.nombre}</h3>
      <p className="mt-1 text-tinta-suave">{item.descripcion}</p>
      <p className="mt-2 mb-4 text-sm font-semibold">{item.unidad}</p>
      <div className="mt-auto">{accion}</div>
    </article>
  );
}

function Plan({ item, media, accion, etiqueta }) {
  return (
    <article
      className={`flex w-full flex-col overflow-hidden rounded-tarjeta bg-campo text-tinta [--foco:var(--color-tinta)] ${item.destacado ? 'border-4 border-acento' : 'border border-borde'}`}
    >
      {media}
      <div className="flex flex-1 flex-col p-5">
        {etiqueta && <p className="mb-2 self-start rounded-full bg-acento px-3 py-1 text-sm font-semibold text-sobre-acento">{etiqueta}</p>}
        <h3 className="font-display text-2xl leading-tight font-titulo">{item.nombre}</h3>
        <p className="mt-2">
          <span className="text-3xl font-bold tabular-nums">{precio(item)}</span>{' '}
          <span className="text-sm text-tinta-suave">{item.unidad}</span>
        </p>
        {item.descripcion && <p className="mt-2 text-tinta-suave">{item.descripcion}</p>}
        <ul className="mt-4 mb-5 space-y-2">
          {item.incluye?.map((linea) => (
            <li key={linea} className="flex gap-2">
              <span aria-hidden="true" className="font-bold">
                ✓
              </span>
              {linea}
            </li>
          ))}
        </ul>
        <div className="mt-auto">{accion}</div>
      </div>
    </article>
  );
}

function Persona({ item, media }) {
  return (
    <article className="flex w-full items-center gap-4 rounded-tarjeta bg-campo p-4 text-tinta">
      {media}
      <div className="min-w-0">
        <h3 className="font-display text-lg leading-snug font-titulo">{item.nombre}</h3>
        <p className="text-sm font-semibold">{item.rol}</p>
        <p className="text-sm text-tinta-suave">{item.descripcion}</p>
      </div>
    </article>
  );
}

const variantes = { producto: Producto, fila: Fila, linea: Linea, servicio: Servicio, plan: Plan, persona: Persona };

// Tarjeta de producto o servicio. "variante": producto, fila, linea, servicio, plan o persona.
export default function Tarjeta({ variante = 'producto', ...props }) {
  const Variante = variantes[variante];
  return <Variante {...props} />;
}
