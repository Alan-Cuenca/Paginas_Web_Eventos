import { useState } from 'react';
import { negocio } from '../data/negocio';
import { formatoPrecio } from '../utils/formato';
import { fotoProducto } from '../utils/fotos';
import { enlaceWhatsApp, numeroWhatsApp } from '../utils/whatsapp';
import ImagenProducto from './ImagenProducto';
import Opcion from './Opcion';

const estiloBoton =
  'flex min-h-13 w-full items-center justify-center rounded-xl bg-whatsapp px-4 text-base font-bold text-white hover:bg-whatsapp-oscuro active:bg-whatsapp-oscuro';

export default function DetalleProducto({ producto, tallaInicial }) {
  const [talla, setTalla] = useState(producto.tallas.includes(tallaInicial) ? tallaInicial : null);
  const [color, setColor] = useState(producto.colores[0]);
  const [faltaTalla, setFaltaTalla] = useState(false);

  const foto = fotoProducto(producto, color);
  const mensaje = [
    `Hola ${negocio.nombre}, quiero pedir:`,
    `• Producto: ${producto.nombre}`,
    `• Talla: ${talla}`,
    `• Color: ${color.nombre}`,
    `• Precio: ${formatoPrecio(producto.precio)}`,
    '¿Está disponible?',
  ].join('\n');

  return (
    <div className="space-y-4">
      <ImagenProducto producto={producto} color={color} />
      {foto && foto.color.nombre !== color.nombre && (
        <p className="text-sm text-tinta-suave">La foto muestra el color {foto.color.nombre.toLowerCase()}.</p>
      )}

      <div>
        <p className="font-display text-4xl leading-none font-bold tabular-nums">{formatoPrecio(producto.precio)}</p>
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
              onChange={() => {
                setTalla(t);
                setFaltaTalla(false);
              }}
            >
              {t}
            </Opcion>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 font-semibold">Color</legend>
        <div className="flex flex-wrap gap-2">
          {producto.colores.map((c) => (
            <Opcion
              key={c.nombre}
              name="detalle-color"
              value={c.nombre}
              checked={color.nombre === c.nombre}
              onChange={() => setColor(c)}
            >
              <span
                aria-hidden="true"
                className="size-4 rounded-full border border-borde"
                style={{ backgroundColor: c.hex }}
              />
              {c.nombre}
            </Opcion>
          ))}
        </div>
      </fieldset>

      <p role="alert" className="font-semibold text-error empty:hidden">
        {faltaTalla ? 'Elige tu talla para hacer el pedido.' : ''}
      </p>
      {!numeroWhatsApp ? (
        <p className="rounded-xl bg-niebla p-3 text-center text-sm text-tinta-suave">
          Los pedidos por WhatsApp aún no están configurados.
        </p>
      ) : talla ? (
        <a href={enlaceWhatsApp(mensaje)} target="_blank" rel="noopener noreferrer" className={estiloBoton}>
          Pedir por WhatsApp
        </a>
      ) : (
        <button type="button" onClick={() => setFaltaTalla(true)} className={`${estiloBoton} cursor-pointer`}>
          Pedir por WhatsApp
        </button>
      )}
    </div>
  );
}
