import fotos from 'virtual:fotos';

const disponibles = new Set(fotos);

// Devuelve la dirección de la foto si existe en public/<rubro>/fotos; si no, null.
export function rutaFoto(rubro, nombre) {
  const ruta = `${rubro}/fotos/${nombre}.webp`;
  return disponibles.has(ruta) ? `/${ruta}` : null;
}
