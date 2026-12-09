// De centímetros a talla. "filas" son pares [talla, largo del pie en cm], de menor a mayor.

// Un pie un poco más corto que la primera talla todavía la puede usar.
const MARGEN = 0.7;

// Devuelve null mientras falta escribir y NaN si no es una medida.
export function leerCm(texto) {
  const limpio = texto.trim().replace(',', '.');
  if (limpio === '') return null;
  if (!/^\d{1,2}(\.\d*)?$/.test(limpio)) return NaN;
  const cm = Number(limpio);
  // Con una sola cifra la persona aún está escribiendo.
  return cm < 10 ? null : cm;
}

export function tallaPara(filas, cm) {
  if (cm === null) return { estado: 'vacio' };
  if (Number.isNaN(cm)) return { estado: 'error' };
  if (cm < filas[0][1] - MARGEN) return { estado: 'menor' };
  const indice = filas.findIndex(([, largo]) => largo >= cm);
  if (indice === -1) return { estado: 'mayor' };
  const [talla, largo] = filas[indice];
  // "Justa": casi no sobra espacio y existe una talla más grande.
  return { estado: 'ok', talla, indice, siguiente: largo - cm < 0.2 ? filas[indice + 1]?.[0] : undefined };
}
