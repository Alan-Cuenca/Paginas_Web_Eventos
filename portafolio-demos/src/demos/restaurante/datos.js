// DATOS DE LA DEMO DE RESTAURANTE Y CAFETERÍA: negocio, carta y reserva.
// Los textos están en textos.js. Todo es ficticio: reemplázalo por los datos del cliente.

export const negocio = {
  nombre: 'Fogón del Mirlo',
  logo: '/restaurante/favicon.svg',
  lema: 'Cocina de casa, de la mañana a la noche',
  aviso: 'Demo con datos ficticios.',
  direccion: 'Calle del Ejemplo 58 y Pasaje Ficticio, Ambato',
  horario: 'Martes a domingo. Lunes cerrado.',
  // Franjas por día: de aquí salen "Abierto ahora" y las horas para reservar. 0 es domingo.
  semana: {
    0: [['08:00', '17:00']],
    1: [],
    2: [['08:00', '21:00']],
    3: [['08:00', '21:00']],
    4: [['08:00', '21:00']],
    5: [['08:00', '21:00']],
    6: [['08:00', '22:00']],
  },
  correo: 'reservas@fogondelmirlo.example',
  // Texto que busca el mapa de Google. Es una ubicación de ejemplo.
  mapaBusqueda: 'Ambato, Ecuador',
};

// ───────── Carta ─────────

export const momentos = [
  { id: 'desayunos', nombre: 'Desayunos', cuando: 'Hasta las 11:30' },
  { id: 'almuerzos', nombre: 'Almuerzos', cuando: 'Desde las 12:00' },
  { id: 'bebidas', nombre: 'Café y bebidas', cuando: 'Todo el día' },
  { id: 'dulces', nombre: 'Dulces', cuando: 'Todo el día' },
];

// "vegetariano: true" muestra la etiqueta.
export const platos = [
  { id: 'desayuno-mirlo', momento: 'desayunos', nombre: 'Desayuno del Mirlo', precio: 5.5, descripcion: 'Huevos al gusto, pan de la casa, jugo y café.' },
  { id: 'tigrillo', momento: 'desayunos', nombre: 'Tigrillo con queso', precio: 4.75, descripcion: 'Verde majado, huevo y queso fresco.', vegetariano: true },
  { id: 'humita', momento: 'desayunos', nombre: 'Humita con café', precio: 3.25, descripcion: 'De choclo tierno, envuelta en su hoja.', vegetariano: true },
  { id: 'bowl', momento: 'desayunos', nombre: 'Frutas con granola', precio: 4, descripcion: 'Fruta de temporada, yogur y miel.', vegetariano: true },
  { id: 'locro', momento: 'almuerzos', nombre: 'Locro de papa', precio: 4.25, descripcion: 'Con aguacate y queso.', vegetariano: true },
  { id: 'seco', momento: 'almuerzos', nombre: 'Seco de pollo', precio: 6.5, descripcion: 'Con arroz amarillo y maduro.' },
  { id: 'trucha', momento: 'almuerzos', nombre: 'Trucha a la plancha', precio: 8.9, descripcion: 'Con papas doradas y ensalada.' },
  { id: 'quinua', momento: 'almuerzos', nombre: 'Ensalada tibia de quinua', precio: 5.75, descripcion: 'Vegetales asados y aderezo de hierbas.', vegetariano: true },
  { id: 'cafe', momento: 'bebidas', nombre: 'Café pasado', precio: 1.5 },
  { id: 'capuchino', momento: 'bebidas', nombre: 'Capuchino', precio: 2.5 },
  { id: 'jugo', momento: 'bebidas', nombre: 'Jugo natural', precio: 2, descripcion: 'Mora, naranjilla o guanábana.' },
  { id: 'horchata', momento: 'bebidas', nombre: 'Horchata de hierbas', precio: 1.75 },
  { id: 'higos', momento: 'dulces', nombre: 'Higos con queso', precio: 3, vegetariano: true },
  { id: 'choclo', momento: 'dulces', nombre: 'Torta de choclo', precio: 2.75, vegetariano: true },
  { id: 'mousse', momento: 'dulces', nombre: 'Mousse de maracuyá', precio: 3.25, vegetariano: true },
];

export const filtros = [
  {
    id: 'momento',
    etiqueta: 'Momento del día',
    tipo: 'chips',
    porDefecto: 'todo',
    opciones: [{ id: 'todo', nombre: 'Toda la carta' }, ...momentos],
    coincide: (p, valor) => p.momento === valor,
  },
];

// ───────── Reserva ─────────

export const MAXIMO_PERSONAS = 12;

const minutos = (hora) => Number(hora.slice(0, 2)) * 60 + Number(hora.slice(3));
const reloj = (total) => `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;

// Horas cada 30 minutos, hasta una hora antes del cierre del día elegido.
// Sin fecha, se muestran las de un sábado.
export function horasDe(fecha) {
  const dia = fecha ? new Date(`${fecha}T12:00`).getDay() : 6;
  return (negocio.semana[dia] ?? []).flatMap(([abre, cierra]) => {
    const horas = [];
    for (let t = minutos(abre); t <= minutos(cierra) - 60; t += 30) horas.push({ id: reloj(t), nombre: reloj(t) });
    return horas;
  });
}

export const camposReserva = [
  { id: 'fecha', etiqueta: 'Día', tipo: 'fecha', requerido: true, anticipacion: 0, ayuda: 'Los lunes está cerrado.' },
  { id: 'hora', etiqueta: 'Hora', tipo: 'lista', requerido: true, opciones: (valores) => horasDe(valores.fecha) },
  {
    id: 'personas',
    etiqueta: 'Personas',
    tipo: 'numero',
    requerido: true,
    min: 1,
    max: MAXIMO_PERSONAS,
    ejemplo: 'Ejemplo: 4',
    ayuda: `Para más de ${MAXIMO_PERSONAS}, escríbenos directo.`,
  },
  {
    id: 'zona',
    etiqueta: '¿Dónde prefieres?',
    resumen: 'Zona',
    tipo: 'opciones',
    opciones: [
      { id: 'salon', nombre: 'Salón' },
      { id: 'terraza', nombre: 'Terraza' },
    ],
  },
  { id: 'nombre', etiqueta: 'A nombre de', tipo: 'texto', requerido: true, autoComplete: 'name', maximo: 40 },
  { id: 'nota', etiqueta: 'Algo que debamos saber', resumen: 'Nota', tipo: 'area', ejemplo: 'Ejemplo: silla para bebé, alergia al maní' },
];
