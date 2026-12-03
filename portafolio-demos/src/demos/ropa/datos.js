// DATOS DE LA DEMO DE ROPA Y BOUTIQUE. Todo es ficticio: reemplázalo por los datos del cliente.

export const negocio = {
  nombre: 'Alba Cereza',
  lema: 'Prendas escogidas una por una',
  aviso: 'Demo con datos ficticios.',
  portada: {
    titulo: 'Estrena sin esperar una ocasión',
    texto: 'Pocas unidades de cada prenda. Desliza el perchero y toca la que te guste.',
  },
  direccion: 'Pasaje Imaginario 45 y Calle de Muestra, Ambato',
  horario: 'Martes a domingo, de 10:00 a 19:00',
  correo: 'hola@albacereza.example',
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
// Para usar una foto, guárdala en public/ropa/fotos/<id>.webp (3:4). Muestra el primer color.
export const prendas = [
  {
    id: 'vestido-solsticio',
    nombre: 'Vestido Solsticio',
    categoria: 'vestidos',
    dibujo: 'vestido',
    precio: 48,
    tallas: ['XS', 'S', 'M', 'L'],
    colores: [cereza, oliva, carbon],
    descripcion: 'Vestido sin mangas, de falda amplia que acompaña el paso.',
  },
  {
    id: 'blusa-garua',
    nombre: 'Blusa Garúa',
    categoria: 'blusas',
    dibujo: 'blusa',
    precio: 26.5,
    tallas: ['S', 'M', 'L', 'XL'],
    colores: [celeste, marfil],
    descripcion: 'Blusa ligera con botones, fácil de llevar dentro o fuera.',
  },
  {
    id: 'blazer-nocturno',
    nombre: 'Blazer Nocturno',
    categoria: 'abrigos',
    dibujo: 'blazer',
    precio: 62,
    tallas: ['S', 'M', 'L'],
    colores: [vino, carbon],
    descripcion: 'Corte recto y solapa marcada para vestir cualquier conjunto.',
  },
  {
    id: 'falda-remolino',
    nombre: 'Falda Remolino',
    categoria: 'abajo',
    dibujo: 'falda',
    precio: 29.9,
    tallas: ['XS', 'S', 'M', 'L'],
    colores: [mostaza, vino, oliva],
    descripcion: 'Falda de tablas con vuelo, a media pierna.',
  },
  {
    id: 'sueter-neblina',
    nombre: 'Suéter Neblina',
    categoria: 'abrigos',
    dibujo: 'sueter',
    precio: 34,
    tallas: ['S', 'M', 'L', 'XL'],
    colores: [marfil, celeste, camel],
    descripcion: 'Tejido suave con puños acanalados para las tardes frías.',
  },
  {
    id: 'pantalon-mirador',
    nombre: 'Pantalón Mirador',
    categoria: 'abajo',
    dibujo: 'pantalon',
    precio: 38,
    tallas: ['S', 'M', 'L', 'XL'],
    colores: [oliva, carbon, camel],
    descripcion: 'Tiro alto y pierna recta, cómodo para todo el día.',
  },
  {
    id: 'bolso-cantaro',
    nombre: 'Bolso Cántaro',
    categoria: 'accesorios',
    dibujo: 'bolso',
    precio: 31,
    tallas: [UNICA],
    colores: [camel, cereza, carbon],
    descripcion: 'Bolso de hombro amplio, con solapa y correa ancha.',
  },
  {
    id: 'vestido-verbena',
    nombre: 'Vestido Verbena',
    categoria: 'vestidos',
    dibujo: 'vestido',
    precio: 55.5,
    tallas: ['S', 'M', 'L'],
    colores: [mostaza, vino],
    descripcion: 'Vestido de fiesta con cintura definida y caída suave.',
  },
  {
    id: 'blusa-alheli',
    nombre: 'Blusa Alhelí',
    categoria: 'blusas',
    dibujo: 'blusa',
    precio: 24,
    tallas: ['XS', 'S', 'M'],
    colores: [cereza, marfil, oliva],
    descripcion: 'Blusa de manga corta amplia, fresca y sencilla.',
  },
];

// Probador. Condiciones DE EJEMPLO.
export const probador = {
  titulo: 'Apártalo y pruébatelo',
  texto: 'Condiciones de ejemplo para la demostración.',
  puntos: [
    { dato: '3 prendas', texto: 'puedes apartar a la vez, sin pagar por adelantado.' },
    { dato: '48 horas', texto: 'las guardamos con tu nombre antes de devolverlas al perchero.' },
    { dato: '30 minutos', texto: 'de probador para ti, con cita por WhatsApp.' },
  ],
};
