import { useState } from 'react';
import { formatoPrecio } from '../../../plantilla/utils/formato';
import { fotoProducto } from '../utils/fotos';
import ImagenProducto from './ImagenProducto';
import Opcion from '../../../plantilla/Opcion';

export default function DetalleProducto({ producto, tallaInicial, onAgregar, onVerBolsa }) {
  const [talla, setTalla] = useState(producto.tallas.includes(tallaInicial) ? tallaInicial : null);
  const [color, setColor] = useState(producto.colores[0]);
  const [faltaTalla, setFaltaTalla] = useState(false);
  const [agregado, setAgregado] = useState('');

  const foto = fotoProducto(producto, color);

  function agregar() {
    if (!talla) {
      setFaltaTalla(true);
      return;
    }
    onAgregar(producto.id, talla, color.nombre);
    setAgregado(`Agregado: talla ${talla}, color ${color.nombre.toLowerCase()}.`);
  }

  return (
    // En escritorio, la imagen va a la izquierda para que el botón quede a la vista.
    <div className="grid gap-4 md:grid-cols-2 md:items-start md:gap-6">
      <div className="space-y-2">
        <ImagenProducto producto={producto} color={color} />
        {foto && foto.color.nombre !== color.nombre && (
          <p className="text-sm text-tinta-suave">La foto muestra el color {foto.color.nombre.toLowerCase()}.</p>
        )}
      </div>

      <div className="space-y-4">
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
                  setAgregado('');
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
                onChange={() => {
                  setColor(c);
                  setAgregado('');
                }}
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
          {faltaTalla ? 'Elige tu talla para agregarlo a la bolsa.' : ''}
        </p>

        <button
          type="button"
          onClick={agregar}
          className="flex min-h-13 w-full cursor-pointer items-center justify-center rounded-xl bg-tinta px-4 font-bold text-white hover:bg-tinta-suave active:bg-tinta-suave"
        >
          Agregar a la bolsa
        </button>

        <div role="status" className="empty:hidden">
          {agregado && (
            <div className="rounded-xl bg-superficie p-4">
              <p className="font-semibold">{agregado}</p>
              <button
                type="button"
                onClick={onVerBolsa}
                className="mt-2 flex min-h-12 w-full cursor-pointer items-center justify-center rounded-xl border border-tinta bg-white px-4 font-bold hover:bg-superficie active:bg-superficie"
              >
                Ver mi bolsa
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
