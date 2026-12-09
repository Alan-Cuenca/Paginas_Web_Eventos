// Para comparar textos sin importar tildes ni mayúsculas.
export const sinTildes = (texto) => texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

// Las imágenes de las demos son de muestra: el texto alternativo lo dice. En el sitio de un
// cliente (VITE_SITIO definido) las imágenes son suyas y el texto queda tal cual.
const esDemo = !import.meta.env.VITE_SITIO;
export const altEjemplo = (descripcion) => (esDemo ? `${descripcion} (imagen de ejemplo)` : descripcion);
