// DATOS DE LA DEMO DE BARBERÍA Y GIMNASIO: negocio, precios, planes, clases y reservas.
// Los textos están en textos.js. Todo es ficticio: reemplázalo por los datos del cliente.

import { diaDeFecha } from '../../plantilla/utils/fechas';

export const negocio = {
  nombre: 'Hierro y Navaja',
  logo: '/barberia-gimnasio/favicon.svg',
  lema: 'Barbería y gimnasio de barrio',
  aviso: 'Demo con datos ficticios.',
  direccion: 'Calle Supuesta 77 y Av. de Ensayo, Ambato',
  horario: 'Lunes a sábado',
  semana: {
    0: [],
    1: [['06:00', '21:00']],
    2: [['06:00', '21:00']],
    3: [['06:00', '21:00']],
    4: [['06:00', '21:00']],
    5: [['06:00', '21:00']],
    6: [['08:00', '16:00']],
  },
  correo: 'hola@hierroynavaja.example',
  // Texto que busca el mapa de Google. Es una ubicación de ejemplo.
  mapaBusqueda: 'Ambato, Ecuador',
};

export const areas = [
  { id: 'barberia', nombre: 'Barbería', resumen: 'Cortes y barba con turno' },
  { id: 'gimnasio', nombre: 'Gimnasio', resumen: 'Planes y clases' },
];

// ───────── Barbería ─────────

export const lista = [
  {
    grupo: 'Cortes',
    servicios: [
      { id: 'clasico', nombre: 'Corte clásico', precio: 7, unidad: '30 min' },
      { id: 'degradado', nombre: 'Degradado', precio: 8.5, unidad: '40 min' },
      { id: 'nino', nombre: 'Corte de niño', precio: 5.5, unidad: '25 min' },
    ],
  },
  {
    grupo: 'Barba',
    servicios: [
      { id: 'perfilado', nombre: 'Perfilado de barba', precio: 4.5, unidad: '20 min' },
      { id: 'toalla', nombre: 'Afeitado con toalla caliente', precio: 7.5, unidad: '30 min' },
    ],
  },
  {
    grupo: 'Combos',
    servicios: [
      { id: 'corte-barba', nombre: 'Corte y barba', precio: 11, unidad: '55 min' },
      { id: 'completo', nombre: 'Servicio completo con lavado', precio: 14, unidad: '70 min' },
    ],
  },
];

export const barberos = [
  { id: 'ivan', nombre: 'Iván Cobre', rol: 'Degradados', descripcion: 'Perfil de ejemplo. De martes a sábado.' },
  { id: 'rafa', nombre: 'Rafa Molde', rol: 'Barba y navaja', descripcion: 'Perfil de ejemplo. De lunes a viernes.' },
];

const horas = ['09:00', '10:00', '11:00', '12:00', '15:00', '16:00', '17:00', '18:00', '19:00'];

// Solo las horas dentro de la atención del día elegido. Sin fecha, se muestran todas.
function horasDe(fecha) {
  const franjas = fecha ? (negocio.semana[diaDeFecha(fecha)] ?? []) : [['00:00', '24:00']];
  return horas.filter((h) => franjas.some(([abre, cierra]) => h >= abre && h < cierra)).map((h) => ({ id: h, nombre: h }));
}

export const camposTurno = [
  {
    id: 'servicio',
    etiqueta: 'Servicio',
    tipo: 'lista',
    requerido: true,
    opciones: lista.flatMap((g) => g.servicios).map((s) => ({ id: s.id, nombre: s.nombre })),
  },
  {
    id: 'barbero',
    etiqueta: '¿Con quién?',
    resumen: 'Barbero',
    tipo: 'opciones',
    requerido: true,
    porDefecto: 'cualquiera',
    opciones: [{ id: 'cualquiera', nombre: 'Cualquiera' }, ...barberos.map((b) => ({ id: b.id, nombre: b.nombre }))],
  },
  { id: 'dia', etiqueta: 'Día', tipo: 'fecha', requerido: true, anticipacion: 0, semana: negocio.semana, ayuda: 'Los domingos está cerrado.' },
  { id: 'hora', etiqueta: 'Hora', tipo: 'lista', requerido: true, opciones: (valores) => horasDe(valores.dia) },
  { id: 'nombre', etiqueta: 'Tu nombre', resumen: 'Nombre', tipo: 'texto', requerido: true, autoComplete: 'name', maximo: 40 },
];

// ───────── Gimnasio ─────────

export const planes = [
  { id: 'diario', nombre: 'Pase del día', precio: 3, unidad: 'por visita', incluye: ['Sala de pesas y cardio', 'Una clase del día'] },
  { id: 'mensual', nombre: 'Mensual', precio: 28, unidad: 'al mes', destacado: true, incluye: ['Sala de pesas y cardio', 'Todas las clases', 'Rutina inicial con entrenador'] },
  { id: 'trimestral', nombre: 'Trimestral', precio: 75, unidad: 'cada 3 meses', incluye: ['Todo lo del plan mensual', 'Revisión de rutina cada mes', 'Un descuento en barbería al mes'] },
];

// Clases por día. 0 es domingo.
const funcional = { nombre: 'Funcional', guia: 'Con Dani', nivel: 'Todo nivel' };
const fuerza = { nombre: 'Fuerza', guia: 'Con Sol', nivel: 'Intermedio' };
const baile = { nombre: 'Bailoterapia', guia: 'Con Mar', nivel: 'Todo nivel' };
const movilidad = { nombre: 'Movilidad', guia: 'Con Sol', nivel: 'Suave' };

export const clases = {
  0: [],
  1: [{ hora: '06:30', ...funcional }, { hora: '18:00', ...fuerza }, { hora: '19:15', ...baile }],
  2: [{ hora: '06:30', ...fuerza }, { hora: '18:00', ...funcional }, { hora: '19:15', ...movilidad }],
  3: [{ hora: '06:30', ...funcional }, { hora: '18:00', ...fuerza }, { hora: '19:15', ...baile }],
  4: [{ hora: '06:30', ...fuerza }, { hora: '18:00', ...funcional }, { hora: '19:15', ...movilidad }],
  5: [{ hora: '06:30', ...funcional }, { hora: '18:00', ...baile }],
  6: [{ hora: '09:00', ...funcional }, { hora: '10:30', ...movilidad }],
};

export const camposGimnasio = [
  {
    id: 'tipo',
    etiqueta: '¿Qué quieres?',
    resumen: 'Pedido',
    tipo: 'opciones',
    requerido: true,
    porDefecto: 'prueba',
    opciones: [
      { id: 'prueba', nombre: 'Clase de prueba' },
      { id: 'inscripcion', nombre: 'Inscribirme' },
    ],
  },
  {
    id: 'plan',
    etiqueta: 'Plan',
    tipo: 'lista',
    requerido: true,
    siVale: (v) => v.tipo === 'inscripcion',
    opciones: planes.map((p) => ({ id: p.id, nombre: p.nombre })),
  },
  {
    id: 'clase',
    etiqueta: 'Clase que te interesa',
    resumen: 'Clase',
    tipo: 'lista',
    siVale: (v) => v.tipo === 'prueba',
    opciones: [funcional, fuerza, baile, movilidad].map((c) => ({ id: c.nombre, nombre: c.nombre })),
  },
  { id: 'dia', etiqueta: 'Día en que irías', resumen: 'Día', tipo: 'fecha', requerido: true, anticipacion: 0, semana: negocio.semana, ayuda: 'Los domingos está cerrado.' },
  { id: 'nombre', etiqueta: 'Tu nombre', resumen: 'Nombre', tipo: 'texto', requerido: true, autoComplete: 'name', maximo: 40 },
];
