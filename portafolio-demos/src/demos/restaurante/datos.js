// DATOS DE LA DEMO DE RESTAURANTE Y CAFETERÍA: negocio, carta, almuerzo y reserva.
// Los textos están en textos.js. Todo es ficticio: reemplázalo por los datos del cliente.

export const negocio = {
  nombre: 'Cazuela',
  logo: '/restaurante/favicon.svg',
  lema: 'Cocina de olla, a fuego lento',
  aviso: 'Demo con datos ficticios y fotos creadas con IA.',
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
  correo: 'reservas@cazuela.example',
  // Texto que busca el mapa de Google. Es una ubicación de ejemplo.
  mapaBusqueda: 'Ambato, Ecuador',
};

// ───────── Arma tu almuerzo ─────────

// Sopa, segundo, jugo y postre. "extra" es lo que se suma al precio base.
export const PRECIO_ALMUERZO = 4.5;

export const sopas = [
  { id: 'locro', nombre: 'Locro de papa', hex: '#f0c75a', extra: 0 },
  { id: 'caldo', nombre: 'Caldo de gallina', hex: '#e7b45a', extra: 0 },
  { id: 'crema', nombre: 'Crema de zapallo', hex: '#e8892f', extra: 0 },
];

export const segundos = [
  { id: 'seco', nombre: 'Seco de pollo', extra: 0 },
  { id: 'trucha', nombre: 'Trucha a la plancha', extra: 2 },
  { id: 'quinua', nombre: 'Quinua tibia (vegetariano)', resumen: 'Quinua tibia, vegetariano', extra: 0 },
];

export const jugos = [
  { id: 'mora', nombre: 'Mora', hex: '#8a2a52', extra: 0 },
  { id: 'naranjilla', nombre: 'Naranjilla', hex: '#f0a02a', extra: 0 },
  { id: 'guanabana', nombre: 'Guanábana', hex: '#f1ecd7', extra: 0 },
];

export const postres = [
  { id: 'higos', nombre: 'Higos con queso', hex: '#6b3a4d', extra: 0 },
  { id: 'choclo', nombre: 'Torta de choclo', hex: '#e9c25a', extra: 0 },
  { id: 'mousse', nombre: 'Mousse de maracuyá', hex: '#f3b92f', extra: 0.5 },
];

const elegido = (lista, id) => lista.find((o) => o.id === id);

// Lo que se está armando, a partir de los valores del formulario.
export const almuerzoElegido = (valores) => ({
  sopa: elegido(sopas, valores.sopa),
  segundo: elegido(segundos, valores.segundo),
  jugo: elegido(jugos, valores.jugo),
  postre: elegido(postres, valores.postre),
});

export function precioAlmuerzo(valores) {
  const { sopa, segundo, jugo, postre } = almuerzoElegido(valores);
  return PRECIO_ALMUERZO + sopa.extra + segundo.extra + jugo.extra + postre.extra;
}

// Cada media hora durante el almuerzo.
const horasAlmuerzo = ['12:00', '12:30', '13:00', '13:30', '14:00', '14:30'].map((h) => ({ id: h, nombre: h }));

export const camposAlmuerzo = [
  { id: 'sopa', etiqueta: 'Sopa', tipo: 'opciones', requerido: true, porDefecto: 'locro', opciones: sopas },
  { id: 'segundo', etiqueta: 'Segundo', tipo: 'opciones', requerido: true, porDefecto: 'seco', opciones: segundos },
  { id: 'jugo', etiqueta: 'Jugo', tipo: 'opciones', requerido: true, porDefecto: 'mora', opciones: jugos },
  { id: 'postre', etiqueta: 'Postre', tipo: 'opciones', requerido: true, porDefecto: 'higos', opciones: postres },
  {
    id: 'modalidad',
    etiqueta: '¿Cómo lo quieres?',
    resumen: 'Modalidad',
    tipo: 'opciones',
    requerido: true,
    porDefecto: 'aqui',
    opciones: [
      { id: 'aqui', nombre: 'Para comer aquí' },
      { id: 'llevar', nombre: 'Para llevar' },
    ],
  },
  { id: 'hora', etiqueta: 'Hora', tipo: 'lista', requerido: true, opciones: horasAlmuerzo, ayuda: 'De martes a viernes, entre las 12:00 y las 15:00.' },
  { id: 'nombre', etiqueta: 'A nombre de', tipo: 'texto', requerido: true, autoComplete: 'name', maximo: 40 },
];

// ───────── Carta ─────────

export const momentos = [
  { id: 'desayunos', nombre: 'Desayunos', cuando: 'Hasta las 11:30' },
  { id: 'almuerzos', nombre: 'Almuerzos', cuando: 'Desde las 12:00' },
  { id: 'bebidas', nombre: 'Café y bebidas', cuando: 'Todo el día' },
  { id: 'dulces', nombre: 'Dulces', cuando: 'Todo el día' },
];

// "vegetariano: true" muestra la etiqueta. "destacado: true" lo pone en "De la cocina" (necesita foto).
export const platos = [
  { id: 'desayuno-mirlo', momento: 'desayunos', nombre: 'Desayuno de la casa', precio: 5.5, descripcion: 'Huevos al gusto, pan de la casa, jugo y café.' },
  { id: 'tigrillo', momento: 'desayunos', nombre: 'Tigrillo con queso', precio: 4.75, descripcion: 'Verde majado, huevo y queso fresco.', vegetariano: true, destacado: true },
  { id: 'humita', momento: 'desayunos', nombre: 'Humita con café', precio: 3.25, descripcion: 'De choclo tierno, envuelta en su hoja.', vegetariano: true },
  { id: 'bowl', momento: 'desayunos', nombre: 'Frutas con granola', precio: 4, descripcion: 'Fruta de temporada, yogur y miel.', vegetariano: true },
  { id: 'locro', momento: 'almuerzos', nombre: 'Locro de papa', precio: 4.25, descripcion: 'Con aguacate y queso.', vegetariano: true, destacado: true },
  { id: 'seco', momento: 'almuerzos', nombre: 'Seco de pollo', precio: 6.5, descripcion: 'Con arroz amarillo y maduro.', destacado: true },
  { id: 'trucha', momento: 'almuerzos', nombre: 'Trucha a la plancha', precio: 8.9, descripcion: 'Con papas doradas y ensalada.', destacado: true },
  { id: 'quinua', momento: 'almuerzos', nombre: 'Ensalada tibia de quinua', precio: 5.75, descripcion: 'Vegetales asados y aderezo de hierbas.', vegetariano: true },
  { id: 'cafe', momento: 'bebidas', nombre: 'Café pasado', precio: 1.5 },
  { id: 'capuchino', momento: 'bebidas', nombre: 'Capuchino', precio: 2.5, destacado: true },
  { id: 'jugo', momento: 'bebidas', nombre: 'Jugo natural', precio: 2, descripcion: 'Mora, naranjilla o guanábana.' },
  { id: 'horchata', momento: 'bebidas', nombre: 'Horchata de hierbas', precio: 1.75 },
  { id: 'higos', momento: 'dulces', nombre: 'Higos con queso', precio: 3, vegetariano: true },
  { id: 'choclo', momento: 'dulces', nombre: 'Torta de choclo', precio: 2.75, vegetariano: true, destacado: true },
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

// ───────── El lugar ─────────

export const ambientes = [
  { id: 'salon', nombre: 'El salón', descripcion: 'Mesas de madera y luz de ventana.' },
  { id: 'terraza', nombre: 'La terraza', descripcion: 'Para desayunar con las lomas de fondo.' },
  { id: 'cafe', nombre: 'El rincón del café', descripcion: 'Café pasado y pan recién hecho.' },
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

// Cuántas sillas dibujar: lo que escribió la persona si es válido, y si no, una mesa para dos.
export function sillasDe(valores) {
  const n = Number(valores.personas);
  return Number.isInteger(n) && n >= 1 && n <= MAXIMO_PERSONAS ? n : 2;
}

export const camposReserva = [
  { id: 'fecha', etiqueta: 'Día', tipo: 'fecha', requerido: true, anticipacion: 0, semana: negocio.semana, ayuda: 'Los lunes está cerrado.' },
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
    porDefecto: 'salon',
    opciones: [
      { id: 'salon', nombre: 'Salón' },
      { id: 'terraza', nombre: 'Terraza' },
    ],
  },
  { id: 'nombre', etiqueta: 'A nombre de', tipo: 'texto', requerido: true, autoComplete: 'name', maximo: 40 },
  { id: 'nota', etiqueta: 'Algo que debamos saber', resumen: 'Nota', tipo: 'area', ejemplo: 'Ejemplo: silla para bebé, alergia al maní' },
];
