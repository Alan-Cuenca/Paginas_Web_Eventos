import { formatoPrecio } from '../../../plantilla/utils/formato';
import ImagenProducto from './ImagenProducto';

// Toda la tarjeta se puede tocar; para el teclado y el lector de pantalla hay un solo botón.
export default function TarjetaCompacta({ producto, onAbrir }) {
  return (
    <article className="relative flex w-full flex-col gap-2 rounded-2xl has-[button:focus-visible]:outline-3 has-[button:focus-visible]:outline-offset-2 has-[button:focus-visible]:outline-tinta">
      <ImagenProducto producto={producto} />
      {producto.nuevo && (
        <p className="absolute top-2 left-2 rounded-full bg-tinta px-3 py-1 text-sm font-semibold text-white">Nuevo</p>
      )}
      <h3 className="font-display text-xl leading-tight font-semibold text-balance">
        <button
          type="button"
          onClick={() => onAbrir(producto)}
          className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none active:text-tinta-suave"
        >
          {producto.nombre}
        </button>
      </h3>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
        <p className="font-display text-2xl leading-none font-bold tabular-nums">{formatoPrecio(producto.precio)}</p>
        <ul className="flex gap-1">
          {producto.colores.map((c) => (
            <li key={c.nombre} className="size-3 rounded-full border border-borde" style={{ backgroundColor: c.hex }}>
              <span className="sr-only">Color {c.nombre}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
