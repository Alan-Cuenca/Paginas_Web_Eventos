import BotonWhatsApp from '../../../plantilla/BotonWhatsApp';
import { formatoPrecio } from '../../../plantilla/utils/formato';
import FotoDulce from './FotoDulce';

// Una tarjeta de la vitrina: la foto grande, el precio y el pedido de un toque.
export default function Bandeja({ producto, mensaje, boton }) {
  return (
    // La capa de fuera "sale del horno" al bajar; la de dentro sobresale al apuntarla.
    <div className="bandeja flex w-full">
      <article className="dulce relative flex w-full flex-col rounded-tarjeta bg-campo text-tinta [--foco:var(--color-tinta)]">
        <div className="overflow-hidden rounded-t-tarjeta bg-acento">
          <FotoDulce producto={producto} />
        </div>
        <div className="flex flex-1 flex-col p-3 md:p-4">
          <h3 className="font-display text-lg leading-snug font-titulo text-balance md:text-xl">{producto.nombre}</h3>
          <p className="mt-1 text-sm text-tinta-suave">{producto.descripcion}</p>
          <p className="mt-auto pt-3">
            <span className="block text-xl font-bold tabular-nums">{formatoPrecio(producto.precio)}</span>
            <span className="block text-sm text-tinta-suave">{producto.unidad}</span>
          </p>
          <BotonWhatsApp mensaje={mensaje} etiqueta={`Pedir ${producto.nombre} por WhatsApp`} className="mt-3">
            {boton}
          </BotonWhatsApp>
        </div>
      </article>
    </div>
  );
}
