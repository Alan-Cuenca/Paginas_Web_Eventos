// Para comparar textos sin importar tildes ni mayúsculas.
export const sinTildes = (texto) => texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
