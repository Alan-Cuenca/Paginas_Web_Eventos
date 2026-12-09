// DATOS DE LA DEMO DE EVENTOS Y HOSPEDAJE: negocio, paquetes, habitaciones, galería y cotización.
// Los textos están en textos.js. Todo es ficticio: reemplázalo por los datos del cliente.

export const negocio = {
  nombre: 'Valle Luciérnaga',
  logo: '/eventos-hospedaje/favicon.svg',
  lema: 'Celebra de tarde y quédate a dormir',
  aviso: 'Demo con datos ficticios.',
  direccion: 'Camino de Muestra, km 7, a las afueras de Ambato',
  horario: 'Visitas con cita, de miércoles a domingo',
  correo: 'reservas@valleluciernaga.example',
  // Texto que busca el mapa de Google. Es una ubicación de ejemplo.
  mapaBusqueda: 'Ambato, Ecuador',
};

export const paquetes = [
  {
    id: 'jardin',
    nombre: 'Jardín',
    capacidad: 60,
    precio: 650,
    desde: true,
    unidad: 'por evento',
    dibujo: 'jardin',
    descripcion: 'Hasta 60 personas.',
    incluye: ['Jardín por 6 horas', 'Carpa, mesas y sillas', 'Una persona que coordina ese día'],
  },
  {
    id: 'casona',
    nombre: 'Casona',
    capacidad: 100,
    precio: 1150,
    desde: true,
    unidad: 'por evento',
    dibujo: 'salon',
    destacado: true,
    descripcion: 'Hasta 100 personas.',
    incluye: ['Salón y jardín por 8 horas', 'Vajilla y sonido básico', 'Una habitación para quien celebra'],
  },
  {
    id: 'valle',
    nombre: 'Valle entero',
    capacidad: 150,
    precio: 1900,
    desde: true,
    unidad: 'por evento',
    dibujo: 'fogata',
    descripcion: 'Hasta 150 personas.',
    incluye: ['Todo el lugar durante un día', 'Cuatro habitaciones', 'Fogata y desayuno de despedida'],
  },
];

export const habitaciones = [
  { id: 'cabana', nombre: 'Cabaña del estanque', precio: 65, unidad: 'por noche, 2 personas', dibujo: 'cabana', descripcion: 'Cama matrimonial, chimenea y desayuno.' },
  { id: 'mirador', nombre: 'Cuarto del mirador', precio: 48, unidad: 'por noche, 2 personas', dibujo: 'lago', descripcion: 'Ventana al valle y desayuno.' },
  { id: 'familiar', nombre: 'Casa familiar', precio: 120, unidad: 'por noche, hasta 6', dibujo: 'desayuno', descripcion: 'Tres cuartos, sala y cocina.' },
];

// Lugares de la galería. "dibujo": jardin, salon, fogata, cabana, lago o desayuno.
// "dato" va arriba del nombre y "detalle" debajo. Para una foto propia agrega
// foto: { src: '/eventos-hospedaje/fotos/jardin.webp', ancho: 1200, alto: 900, alt: 'Qué se ve en la foto' }.
export const galeria = [
  { id: 'jardin', titulo: 'El jardín con luces', dato: 'Hasta 60 personas', dibujo: 'jardin', detalle: 'Carpa, mesas largas y una guirnalda de focos que se prende al caer la tarde.' },
  { id: 'salon', titulo: 'El salón de la casona', dato: 'Hasta 100 personas', dibujo: 'salon', detalle: 'Ventanales en arco y piso de madera para bailar hasta la una de la mañana.' },
  { id: 'fogata', titulo: 'Fogata al anochecer', dato: 'Desde las 19:00', dibujo: 'fogata', detalle: 'Troncos alrededor del fuego para cerrar la noche con un canelazo.' },
  { id: 'cabana', titulo: 'La cabaña del estanque', dato: 'Para 2 personas', dibujo: 'cabana', detalle: 'Chimenea, cama matrimonial y el estanque a unos pasos de la puerta.' },
  { id: 'desayuno', titulo: 'Desayuno en el corredor', dato: 'De 07:30 a 10:00', dibujo: 'desayuno', detalle: 'Pan de la casa, fruta y café de altura mirando el valle.' },
];

// ───────── Cotización ─────────

export const MAXIMO_PERSONAS = 150;

const tipos = [
  { id: 'matrimonio', nombre: 'Matrimonio' },
  { id: 'cumple', nombre: 'Cumpleaños' },
  { id: 'empresa', nombre: 'Reunión de empresa' },
  { id: 'hospedaje', nombre: 'Solo hospedaje' },
];

const extrasEvento = [
  { id: 'flores', nombre: 'Arreglos florales', extra: 180 },
  { id: 'fogata', nombre: 'Fogata', extra: 40 },
  { id: 'transporte', nombre: 'Transporte desde Ambato', extra: 120 },
];

const extrasHospedaje = [
  { id: 'cena', nombre: 'Cena para dos', extra: 28 },
  { id: 'fogata', nombre: 'Fogata', extra: 40 },
];

const esHospedaje = (v) => v.tipo === 'hospedaje';
const esEvento = (v) => v.tipo !== 'hospedaje';
const extrasDe = (v) => (esHospedaje(v) ? extrasHospedaje : extrasEvento);

export const camposCotizacion = [
  { id: 'tipo', etiqueta: '¿Qué quieres reservar?', resumen: 'Tipo', tipo: 'lista', requerido: true, opciones: tipos },
  {
    id: 'paquete',
    etiqueta: 'Paquete',
    tipo: 'lista',
    siVale: esEvento,
    opciones: paquetes.map((p) => ({ id: p.id, nombre: `${p.nombre}, hasta ${p.capacidad} personas` })),
  },
  {
    id: 'habitacion',
    etiqueta: 'Habitación',
    tipo: 'lista',
    siVale: esHospedaje,
    opciones: habitaciones.map((h) => ({ id: h.id, nombre: h.nombre })),
  },
  { id: 'fecha', etiqueta: 'Fecha', tipo: 'fecha', requerido: true, anticipacion: 3 },
  { id: 'personas', etiqueta: 'Personas', tipo: 'numero', requerido: true, min: 1, max: MAXIMO_PERSONAS, ejemplo: 'Ejemplo: 60' },
  { id: 'noches', etiqueta: 'Noches', tipo: 'numero', requerido: true, siVale: esHospedaje, min: 1, max: 14, ejemplo: 'Ejemplo: 2' },
  { id: 'extras', etiqueta: 'Agregar', resumen: 'Extras', tipo: 'casillas', opciones: extrasDe },
  { id: 'nombre', etiqueta: 'Tu nombre', resumen: 'Nombre', tipo: 'texto', requerido: true, autoComplete: 'name', maximo: 50 },
];

// Estimado referencial: base del paquete (o habitación por noches) más los extras.
export function estimado(v) {
  let base;
  if (esHospedaje(v)) {
    const habitacion = habitaciones.find((h) => h.id === v.habitacion);
    const noches = Number(v.noches);
    if (!habitacion || !Number.isInteger(noches) || noches < 1 || noches > 14) return null;
    base = habitacion.precio * noches;
  } else {
    base = paquetes.find((p) => p.id === v.paquete)?.precio;
    if (base === undefined) return null;
  }
  return base + extrasDe(v).filter((e) => v.extras.includes(e.id)).reduce((suma, e) => suma + e.extra, 0);
}
