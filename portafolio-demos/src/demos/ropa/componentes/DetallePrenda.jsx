import { useState } from 'react';
import BotonWhatsApp from '../../../plantilla/BotonWhatsApp';
import Opcion from '../../../plantilla/Opcion';
import { formatoPrecio } from '../../../plantilla/utils/formato';
import { negocio, UNICA } from '../datos';
import Prenda from './Prenda';

export default function DetallePrenda({ prenda }) {
  const [talla, setTalla] = useState(prenda.tallas.length === 1 ? prenda.tallas[0] : null);
  const [color, setColor] = useState(prenda.colores[0]);

  const eleccion = `${prenda.nombre}, ${talla === UNICA ? 'talla única' : `talla ${talla}`}, color ${color.nombre.toLowerCase()} (${formatoPrecio(prenda.precio)})`;

  return (
    <div className="grid gap-4 md:grid-cols-2 md:items-start md:gap-6">
      <div className="bg-superficie">
        <Prenda prenda={prenda} color={color} className="max-h-[40dvh] md:max-h-none" />
      </div>

      <div className="space-y-4">
        <div>
          <p className="font-display text-3xl font-titulo tabular-nums">{formatoPrecio(prenda.precio)}</p>
          <p className="mt-2 text-tinta-suave">{prenda.descripcion}</p>
        </div>

        <fieldset>
          <legend className="mb-2 font-semibold">Talla</legend>
          <div className="flex flex-wrap gap-2">
            {prenda.tallas.map((t) => (
              <Opcion key={t} name="detalle-talla" value={t} checked={talla === t} onChange={() => setTalla(t)}>
                {t}
              </Opcion>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 font-semibold">Color</legend>
          <div className="flex flex-wrap gap-2">
            {prenda.colores.map((c) => (
              <Opcion
                key={c.nombre}
                name="detalle-color"
                value={c.nombre}
                checked={color.nombre === c.nombre}
                onChange={() => setColor(c)}
              >
                <span aria-hidden="true" className="size-4 border border-borde" style={{ backgroundColor: c.hex }} />
                {c.nombre}
              </Opcion>
            ))}
          </div>
        </fieldset>

        <BotonWhatsApp
          falta={talla ? '' : 'Elige tu talla para escribir el pedido.'}
          mensaje={`Hola ${negocio.nombre}, quiero pedir: ${eleccion}. ¿Está disponible?`}
        >
          Pedir por WhatsApp
        </BotonWhatsApp>
      </div>
    </div>
  );
}
