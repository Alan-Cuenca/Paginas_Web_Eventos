import { useState } from 'react';
import BotonWhatsApp from '../BotonWhatsApp';
import Opcion from '../Opcion';
import { formatoPrecio } from '../utils/formato';
import { textoTalla } from './pedido';

// Detalle con tallas y colores. "imagen" y "nota" son funciones(producto, color).
// "ayudaTalla", si se da, es una función({ producto, usar }) que ayuda a elegir sin salir de la ventana.
export default function DetalleProducto({ negocio, producto, tallaInicial, imagen, nota, onAgregar, onVerBolsa, onGuia, ayudaTalla }) {
  const unica = producto.tallas.length === 1 ? producto.tallas[0] : null;
  const [talla, setTalla] = useState(producto.tallas.find((t) => String(t) === String(tallaInicial)) ?? unica);
  const [color, setColor] = useState(producto.colores[0]);
  const [faltaTalla, setFaltaTalla] = useState(false);
  const [agregado, setAgregado] = useState('');
  const [ayuda, setAyuda] = useState(false);

  function elegirTalla(t) {
    setTalla(t);
    setFaltaTalla(false);
    setAgregado('');
  }

  function usar(t) {
    elegirTalla(t);
    setAyuda(false);
    // El foco vuelve a la talla elegida, porque el botón que se tocó desaparece.
    requestAnimationFrame(() => document.querySelector(`dialog[open] input[name="detalle-talla"][value="${t}"]`)?.focus());
  }

  function agregar() {
    if (talla == null) {
      setFaltaTalla(true);
      return;
    }
    onAgregar(producto.id, talla, color.nombre);
    setAgregado(`Agregado: ${textoTalla(talla)}, color ${color.nombre.toLowerCase()}.`);
  }

  const aviso = nota?.(producto, color);

  return (
    // En escritorio, la imagen va a la izquierda para que los botones queden a la vista.
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-start md:gap-6">
      <div className="space-y-2">
        <div className="overflow-hidden rounded-tarjeta bg-superficie">{imagen(producto, color)}</div>
        {aviso && <p className="text-sm text-tinta-suave">{aviso}</p>}
      </div>

      <div className="space-y-4">
        <div>
          <p className="font-display text-3xl leading-none font-titulo tabular-nums">{formatoPrecio(producto.precio)}</p>
          <p className="mt-2 text-tinta-suave">{producto.descripcion}</p>
        </div>

        <fieldset>
          <legend className="mb-2 font-semibold">Talla</legend>
          <div className="flex flex-wrap gap-2">
            {producto.tallas.map((t) => (
              <Opcion
                key={t}
                name="detalle-talla"
                value={t}
                checked={talla === t}
                onChange={() => elegirTalla(t)}
              >
                {t}
              </Opcion>
            ))}
          </div>
          {ayudaTalla ? (
            <button
              type="button"
              aria-expanded={ayuda}
              onClick={() => setAyuda(!ayuda)}
              className="inline-flex min-h-11 cursor-pointer items-center font-semibold underline"
            >
              ¿Cuál es mi talla?
            </button>
          ) : (
            onGuia && (
              <a href="#guia-tallas" onClick={onGuia} className="inline-flex min-h-11 items-center font-semibold underline">
                ¿Cuál es mi talla?
              </a>
            )
          )}
        </fieldset>

        {ayuda && ayudaTalla({ producto, usar })}

        <fieldset>
          <legend className="mb-2 font-semibold">Color</legend>
          <div className="flex flex-wrap gap-2">
            {producto.colores.map((c) => (
              <Opcion
                key={c.nombre}
                name="detalle-color"
                value={c.nombre}
                checked={color.nombre === c.nombre}
                onChange={() => {
                  setColor(c);
                  setAgregado('');
                }}
              >
                <span aria-hidden="true" className="size-4 rounded-full border border-borde" style={{ backgroundColor: c.hex }} />
                {c.nombre}
              </Opcion>
            ))}
          </div>
        </fieldset>

        <p role="alert" className="font-semibold text-error empty:hidden">
          {faltaTalla ? 'Elige tu talla para agregarlo a la bolsa.' : ''}
        </p>

        <button
          type="button"
          onClick={agregar}
          className="flex min-h-12 w-full cursor-pointer items-center justify-center rounded-control bg-accion px-4 font-bold text-sobre-accion hover:bg-accion-hover active:bg-accion-hover"
        >
          Agregar a la bolsa
        </button>

        <div role="status" className="empty:hidden">
          {agregado && (
            <div className="rounded-tarjeta bg-superficie p-4">
              <p className="font-semibold">{agregado}</p>
              <button
                type="button"
                onClick={onVerBolsa}
                className="mt-2 flex min-h-12 w-full cursor-pointer items-center justify-center rounded-control border border-tinta bg-campo px-4 font-bold"
              >
                Ver mi bolsa
              </button>
            </div>
          )}
        </div>

        <BotonWhatsApp
          falta={talla == null ? 'Elige tu talla para escribir el pedido.' : ''}
          mensaje={
            talla == null
              ? ''
              : `Hola ${negocio.nombre}, quiero pedir: ${producto.nombre}, ${textoTalla(talla)}, color ${color.nombre.toLowerCase()} (${formatoPrecio(producto.precio)}). ¿Está disponible?`
          }
        >
          Pedir solo este por WhatsApp
        </BotonWhatsApp>
      </div>
    </div>
  );
}
