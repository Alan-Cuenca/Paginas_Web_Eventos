import { formatoPrecio } from '../utils/formato';
import { enlaceWhatsApp, numeroWhatsApp } from '../utils/whatsapp';
import { mensajePedido, textoTalla } from './pedido';
import { MAXIMO } from './useBolsa';

const estiloCantidad =
  'size-11 cursor-pointer rounded-control border border-borde text-xl font-bold hover:bg-superficie active:bg-superficie disabled:cursor-not-allowed disabled:opacity-40';

export default function Bolsa({ bolsa, negocio, imagen, onSeguir }) {
  const { lineas, total, quitado } = bolsa;

  return (
    <div className="space-y-4">
      <div role="status" className="empty:hidden">
        {quitado && (
          <p className="flex items-center justify-between gap-2 rounded-control bg-superficie py-1 pr-1 pl-4">
            <span>Quitaste un producto.</span>
            <button type="button" onClick={bolsa.deshacer} className="min-h-11 cursor-pointer rounded-control px-4 font-bold underline">
              Deshacer
            </button>
          </p>
        )}
      </div>

      {lineas.length === 0 ? (
        <div className="py-4 text-center">
          <p>Tu bolsa está vacía.</p>
          <button
            type="button"
            onClick={onSeguir}
            className="mt-4 min-h-12 cursor-pointer rounded-control bg-accion px-6 font-bold text-sobre-accion hover:bg-accion-hover"
          >
            Ver el catálogo
          </button>
        </div>
      ) : (
        <>
          <ul className="space-y-4">
            {lineas.map((l) => {
              const nombre = `${l.producto.nombre}, ${textoTalla(l.talla)}, ${l.color}`;
              return (
                <li key={l.clave} className="flex gap-4 border-b border-superficie pb-4">
                  <div className="w-24 shrink-0 self-start overflow-hidden rounded-tarjeta bg-superficie">
                    {imagen(l.producto, l.colorDatos)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-lg leading-tight font-titulo">{l.producto.nombre}</h3>
                    <p className="text-sm text-tinta-suave">
                      {textoTalla(l.talla)}, {l.color}
                    </p>
                    <p className="text-xl font-bold tabular-nums">{formatoPrecio(l.centavos / 100)}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => bolsa.cambiarCantidad(l.clave, l.cantidad - 1)}
                        disabled={l.cantidad <= 1}
                        aria-label={`Quitar una unidad de ${nombre}`}
                        className={estiloCantidad}
                      >
                        <span aria-hidden="true">−</span>
                      </button>
                      <span className="min-w-6 text-center font-bold tabular-nums" aria-live="polite">
                        <span className="sr-only">Cantidad: </span>
                        {l.cantidad}
                      </span>
                      <button
                        type="button"
                        onClick={() => bolsa.cambiarCantidad(l.clave, l.cantidad + 1)}
                        disabled={l.cantidad >= MAXIMO}
                        aria-label={`Agregar una unidad de ${nombre}`}
                        className={estiloCantidad}
                      >
                        <span aria-hidden="true">+</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => bolsa.quitar(l.clave)}
                        aria-label={`Quitar ${nombre} de la bolsa`}
                        className="ml-auto min-h-11 cursor-pointer rounded-control px-2 text-sm font-semibold underline"
                      >
                        Quitar
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div>
            <p className="flex items-baseline justify-between gap-4">
              <span className="font-semibold">Total estimado</span>
              <span className="font-display text-3xl font-titulo tabular-nums">{formatoPrecio(total)}</span>
            </p>
            <p className="text-sm text-tinta-suave">La disponibilidad, el envío y el valor final se confirman por WhatsApp.</p>
          </div>

          {numeroWhatsApp ? (
            <a
              href={enlaceWhatsApp(mensajePedido(negocio, lineas, total))}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 w-full items-center justify-center rounded-control bg-whatsapp px-4 font-bold text-white hover:bg-whatsapp-oscuro active:bg-whatsapp-oscuro"
            >
              Enviar pedido por WhatsApp
            </a>
          ) : (
            <p className="rounded-control bg-superficie p-3 text-center text-sm text-tinta-suave">
              Los pedidos por WhatsApp aún no están configurados.
            </p>
          )}
        </>
      )}
    </div>
  );
}
