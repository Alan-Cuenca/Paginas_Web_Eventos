// DATOS DE LA DEMO DE ROPA Y BOUTIQUE: negocio, prendas y filtros. Los textos están en textos.js.
// Todo es ficticio: reemplázalo por los datos del cliente.

export const negocio = {
  nombre: 'Vaivén',
  logo: '/ropa/favicon.svg',
  lema: 'Prendas escogidas una por una',
  aviso: 'Demo con datos ficticios y fotos creadas con IA.',
  direccion: 'Pasaje Imaginario 45 y Calle de Muestra, Ambato',
  horario: 'Martes a domingo, de 10:00 a 19:00',
  // Franjas por día para el aviso "Abierto ahora". 0 es domingo.
  semana: {
    0: [['10:00', '19:00']],
    1: [],
    2: [['10:00', '19:00']],
    3: [['10:00', '19:00']],
    4: [['10:00', '19:00']],
    5: [['10:00', '19:00']],
    6: [['10:00', '19:00']],
  },
  correo: 'hola@vaiven.example',
  // Texto que busca el mapa de Google. Es una ubicación de ejemplo.
  mapaBusqueda: 'Ambato, Ecuador',
};

export const categorias = [
  { id: 'todo', nombre: 'Todo' },
  { id: 'vestidos', nombre: 'Vestidos' },
  { id: 'blusas', nombre: 'Blusas' },
  { id: 'abajo', nombre: 'Faldas y pantalones' },
  { id: 'abrigos', nombre: 'Abrigos' },
  { id: 'accesorios', nombre: 'Accesorios' },
];

export const UNICA = 'Única';
export const tallas = ['XS', 'S', 'M', 'L', 'XL'];

// Colores reutilizables: nombre visible y código hexadecimal.
const cereza = { nombre: 'Cereza', hex: '#b3123f' };
const vino = { nombre: 'Vino', hex: '#5c1636' };
const oliva = { nombre: 'Oliva', hex: '#6f7038' };
const marfil = { nombre: 'Marfil', hex: '#f3ead9' };
const celeste = { nombre: 'Celeste', hex: '#8fb4cf' };
const carbon = { nombre: 'Carbón', hex: '#38343a' };
const mostaza = { nombre: 'Mostaza', hex: '#c4902c' };
const camel = { nombre: 'Camel', hex: '#a9744a' };

// "dibujo" puede ser: vestido, blusa, blazer, sueter, falda, pantalon o bolso.
// Fotos en public/ropa/fotos: <id>.webp (puesta, 750 × 1000) y <id>-percha.webp (colgada,
// sin fondo, 440 × 700). Muestran el primer color. Sin foto, se ve un dibujo.
export const prendas = [
  {
    id: 'vestido-solsticio',
    nombre: 'Vestido Solsticio',
    categoria: 'vestidos',
    dibujo: 'vestido',
    precio: 48,
    tallas: ['XS', 'S', 'M', 'L'],
    colores: [cereza, oliva, carbon],
    descripcion: 'Vestido sin mangas, de falda amplia. Calza ajustado arriba y suelto desde la cintura.',
  },
  {
    id: 'blusa-garua',
    nombre: 'Blusa Garúa',
    categoria: 'blusas',
    dibujo: 'blusa',
    precio: 26.5,
    tallas: ['S', 'M', 'L', 'XL'],
    colores: [celeste, marfil],
    descripcion: 'Blusa ligera con botones. Calza suelta: si dudas entre dos tallas, elige la menor.',
  },
  {
    id: 'blazer-nocturno',
    nombre: 'Blazer Nocturno',
    categoria: 'abrigos',
    dibujo: 'blazer',
    precio: 62,
    tallas: ['S', 'M', 'L'],
    colores: [vino, carbon],
    descripcion: 'Corte recto y solapa marcada. Calza justo en hombros; llega a la cadera.',
  },
  {
    id: 'falda-remolino',
    nombre: 'Falda Remolino',
    categoria: 'abajo',
    dibujo: 'falda',
    precio: 29.9,
    tallas: ['XS', 'S', 'M', 'L'],
    colores: [mostaza, vino, oliva],
    descripcion: 'Falda de tablas a media pierna, con pretina firme en la cintura.',
  },
  {
    id: 'sueter-neblina',
    nombre: 'Suéter Neblina',
    categoria: 'abrigos',
    dibujo: 'sueter',
    precio: 34,
    tallas: ['S', 'M', 'L', 'XL'],
    colores: [marfil, celeste, camel],
    descripcion: 'Tejido suave con puños acanalados. Calza holgado.',
  },
  {
    id: 'pantalon-mirador',
    nombre: 'Pantalón Mirador',
    categoria: 'abajo',
    dibujo: 'pantalon',
    precio: 38,
    tallas: ['S', 'M', 'L', 'XL'],
    colores: [oliva, carbon, camel],
    descripcion: 'Tiro alto y pierna recta hasta el tobillo. Calza según tu talla.',
  },
  {
    id: 'bolso-cantaro',
    nombre: 'Bolso Cántaro',
    categoria: 'accesorios',
    dibujo: 'bolso',
    precio: 31,
    tallas: [UNICA],
    colores: [camel, cereza, carbon],
    descripcion: 'Bolso de hombro con solapa y correa ancha. Caben una libreta y lo del día.',
  },
  {
    id: 'vestido-verbena',
    nombre: 'Vestido Verbena',
    categoria: 'vestidos',
    dibujo: 'vestido',
    precio: 55.5,
    tallas: ['S', 'M', 'L'],
    colores: [mostaza, vino],
    descripcion: 'Vestido de fiesta con cintura definida y largo bajo la rodilla.',
  },
  {
    id: 'blusa-alheli',
    nombre: 'Blusa Alhelí',
    categoria: 'blusas',
    dibujo: 'blusa',
    precio: 24,
    tallas: ['XS', 'S', 'M'],
    colores: [cereza, marfil, oliva],
    descripcion: 'Blusa de manga corta amplia y fresca. Calza suelta.',
  },
];

// ───────── Filtros ─────────

export const filtros = [
  {
    id: 'categoria',
    etiqueta: 'Categoría',
    tipo: 'chips',
    porDefecto: 'todo',
    opciones: categorias,
    coincide: (p, valor) => p.categoria === valor,
  },
  {
    id: 'talla',
    etiqueta: 'Mi talla',
    tipo: 'lista',
    opciones: [{ id: '', nombre: 'Todas' }, ...tallas.map((t) => ({ id: t, nombre: t }))],
    chip: (opcion) => `Talla ${opcion.nombre}`,
    coincide: (p, valor) => p.tallas.includes(valor) || p.tallas.includes(UNICA),
  },
];
