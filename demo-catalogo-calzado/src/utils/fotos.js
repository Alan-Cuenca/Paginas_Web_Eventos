import fotos from 'virtual:fotos';

const disponibles = new Set(fotos);
const sinTildes = (texto) => texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// Devuelve la ruta de la foto si existe en public/fotos; si no, null.
export const rutaFoto = (nombre) => (disponibles.has(`${nombre}.webp`) ? `/fotos/${nombre}.webp` : null);

// Foto del producto en el color elegido. Si no hay foto de ese color, usa la principal.
export function fotoProducto(producto, color = producto.colores[0]) {
  const principal = producto.colores[0];
  const delColor = rutaFoto(`${producto.id}-${sinTildes(color.nombre)}`);
  if (delColor) return { src: delColor, color };
  const base = rutaFoto(producto.id);
  return base ? { src: base, color: principal } : null;
}
