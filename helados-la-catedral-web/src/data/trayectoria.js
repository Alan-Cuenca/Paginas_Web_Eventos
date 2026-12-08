// Hitos de la historia de Don Segundo Oña, "El Marinero".
//
// Solo usan hechos que el sitio o su manual (apple-catedral-design.md) ya cuentan.
// Cuando falta un dato, `anio` queda en null y `pendiente` dice qué hay que confirmar
// con la familia. Ese aviso se ve solo en desarrollo (npm run dev), nunca en el sitio publicado.
//
// PENDIENTE: el orden de los hitos 2 a 4 se deduce del texto del sitio ("sede actual",
// "nuevos y especiales"), no de fechas. Confirmarlo cuando se tengan los años.
//
// `icono`: coche | paila | esquina | nuevos | familia (se traduce a un ícono en el componente).
// `tono`: magenta | morado | naranja (colores del logo, definidos en @theme de index.css).

export const TRAYECTORIA = [
  {
    id: 'comienzo',
    anio: 1988,
    etiqueta: 'El comienzo',
    titulo: 'Un coche prestado',
    texto:
      'Don Segundo Oña, “El Marinero”, empezó a vender helados con un coche prestado. Su esposa y su suegro lo empujaban con él por las calles de Ambato.',
    icono: 'coche',
    tono: 'magenta',
  },
  {
    id: 'paila',
    anio: null,
    pendiente: 'Confirmar desde qué año se hacen el coco y el taxo (la mora ya figura con la receta de 1988).',
    etiqueta: 'La paila',
    titulo: 'Los sabores de siempre',
    texto:
      'Mora, coco y taxo, batidos a diario en paila con fruta fresca. Son los sabores tradicionales de la casa.',
    icono: 'paila',
    tono: 'morado',
  },
  {
    id: 'esquina',
    anio: null,
    pendiente: 'Confirmar el año en que se abrió el local de Simón Bolívar y Juan Montalvo.',
    etiqueta: 'La esquina',
    titulo: 'Frente a la Catedral',
    texto:
      'El local está en la esquina de Simón Bolívar y Juan Montalvo, frente a la Catedral. Ahí se reúnen familias y turistas cada tarde.',
    icono: 'esquina',
    tono: 'magenta',
  },
  {
    id: 'nuevos',
    anio: null,
    pendiente: 'Confirmar el año en que se sumaron maracuyá, café, ron con pasas y guanábana.',
    etiqueta: 'Lo nuevo',
    titulo: 'Nuevos sabores',
    texto:
      'A la carta llegaron maracuyá, café, ron con pasas y guanábana, sin dejar de lado los sabores de siempre.',
    icono: 'nuevos',
    tono: 'naranja',
  },
  {
    id: 'hoy',
    anio: null,
    etiqueta: 'Hoy',
    titulo: 'Una empresa familiar',
    texto:
      'Más de 35 años después, la familia sigue al frente: tres generaciones con la misma receta artesanal.',
    icono: 'familia',
    tono: 'morado',
    enlace: { href: '#sabores', texto: 'Ver los sabores' },
  },
];
