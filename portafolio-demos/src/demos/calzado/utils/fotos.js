import { rutaFoto as rutaDe } from '../../../plantilla/utils/fotos';
import { sinTildes } from '../../../plantilla/utils/texto';

export const rutaFoto = (nombre) => rutaDe('calzado', nombre);

// Foto del producto en el color elegido. Si no hay foto de ese color, usa la principal.
export function fotoProducto(producto, color = producto.colores[0]) {
  const principal = producto.colores[0];
  const delColor = rutaFoto(`${producto.id}-${sinTildes(color.nombre)}`);
  if (delColor) return { src: delColor, color };
  const base = rutaFoto(producto.id);
  return base ? { src: base, color: principal } : null;
}
