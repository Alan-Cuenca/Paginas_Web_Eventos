import { negocio } from '../datos';
import { formatoPrecio } from '../../../plantilla/utils/formato';

// Un solo mensaje con todo lo que hay en la bolsa.
export function mensajePedido(lineas, total) {
  return [
    `Hola ${negocio.nombre}, quiero hacer este pedido:`,
    ...lineas.map(
      (l) =>
        `• ${l.cantidad} × ${l.producto.nombre}, talla ${l.talla}, color ${l.color}: ${formatoPrecio(l.centavos / 100)}`,
    ),
    `Total estimado: ${formatoPrecio(total)}`,
    '¿Está disponible? Me confirman el envío, por favor.',
  ].join('\n');
}
