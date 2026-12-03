// DATOS DE LA DEMO DE CALZADO: negocio, catálogo y textos de ayuda.
// Todo es ficticio: reemplázalo por los datos del cliente.

// ───────── Negocio ─────────

export const negocio = {
  nombre: 'Calzado Demo',
  lema: 'Pasos cómodos para toda la familia',
  // Franja superior. Es un dato de ejemplo.
  aviso: 'Demo con datos ficticios.',
  // Campaña de la portada.
  campana: {
    titulo: 'Zapatos para todo lo que haces',
    texto: 'La nueva colección para el trabajo, la escuela y el fin de semana.',
  },
  descripcion: 'Eliges talla y color, y tu pedido llega escrito a WhatsApp. Sin registros.',
  direccion: 'Av. de Ejemplo 123 y Calle Ficticia, Ambato',
  horario: 'Lunes a sábado, de 09:00 a 19:00',
  correo: 'hola@calzadodemo.example',
  // Texto que busca el mapa de Google. Es una ubicación de ejemplo.
  mapaBusqueda: 'Ambato, Ecuador',
};

// ───────── Catálogo ─────────

// Para cambiar los productos solo se edita esta parte.
//
// Cada producto lleva:
//   id         texto único, sin espacios
//   nombre     como se mostrará en la página
//   categoria  'hombre', 'mujer' o 'nino'
//   precio     en dólares, con punto decimal (39.9)
//   tallas     lista de tallas disponibles (números)
//   colores    lista de colores; el primero se muestra por defecto
//   tipo       dibujo: 'deportivo', 'bota', 'sandalia' o 'formal'
//   descripcion una frase para el detalle del producto
//   nuevo      (opcional) true muestra la etiqueta "Nuevo" y lo pone en destacados
//   destacado  (opcional) true lo pone en destacados
//
// FOTOS: no se escriben aquí. Guarda la foto en public/calzado/fotos/ con el id del producto
// (por ejemplo trote-andino.webp). Para otro color: trote-andino-negro.webp.
// Mientras no exista, se muestra un dibujo. Ver docs/guia-fotos-calzado.md.

// Tipos de calzado para el filtro del catálogo.
export const tipos = [
  { id: 'todos', nombre: 'Todos' },
  { id: 'deportivo', nombre: 'Deportivos' },
  { id: 'formal', nombre: 'Formales' },
  { id: 'bota', nombre: 'Botas' },
  { id: 'sandalia', nombre: 'Sandalias' },
];

export const categorias = [
  { id: 'todos', nombre: 'Todos' },
  { id: 'hombre', nombre: 'Hombre' },
  { id: 'mujer', nombre: 'Mujer' },
  { id: 'nino', nombre: 'Niño' },
];

// Colores reutilizables: nombre visible y código hexadecimal.
const negro = { nombre: 'Negro', hex: '#3f3f46' };
const blanco = { nombre: 'Blanco', hex: '#f4f4f5' };
const cafe = { nombre: 'Café', hex: '#7c4a21' };
const miel = { nombre: 'Miel', hex: '#c08436' };
const azul = { nombre: 'Azul', hex: '#1d4e89' };
const rojo = { nombre: 'Rojo', hex: '#b42318' };
const rosado = { nombre: 'Rosado', hex: '#d9668f' };
const verde = { nombre: 'Verde', hex: '#3f6b46' };
const beige = { nombre: 'Beige', hex: '#cdb494' };

// Categorías de la portada. "dibujo" se usa mientras no exista fotos/categoria-<id>.webp
export const vitrinas = [
  { id: 'mujer', nombre: 'Mujer', dibujo: { tipo: 'sandalia', color: rojo.hex } },
  { id: 'hombre', nombre: 'Hombre', dibujo: { tipo: 'bota', color: miel.hex } },
  { id: 'nino', nombre: 'Niño', dibujo: { tipo: 'deportivo', color: azul.hex } },
];

// Dibujos de la portada mientras no exista fotos/portada.webp
export const dibujosPortada = [
  { tipo: 'deportivo', color: rosado.hex },
  { tipo: 'bota', color: miel.hex },
  { tipo: 'sandalia', color: rojo.hex },
  { tipo: 'formal', color: negro.hex },
];

export const productos = [
  {
    id: 'trote-andino',
    descripcion: 'Deportivo ligero con suela amplia para caminar todo el día.',
    nuevo: true,
    nombre: 'Deportivo Trote Andino',
    categoria: 'hombre',
    precio: 42.5,
    tallas: [39, 40, 41, 42, 43],
    colores: [azul, negro, verde],
    tipo: 'deportivo',
  },
  {
    id: 'formal-clasico',
    descripcion: 'Corte limpio para la oficina y las ocasiones especiales.',
    nombre: 'Zapato Formal Clásico',
    categoria: 'hombre',
    precio: 54.9,
    tallas: [39, 40, 41, 42, 44],
    colores: [negro, cafe],
    tipo: 'formal',
  },
  {
    id: 'bota-paramo',
    descripcion: 'Bota de caña media con suela de buen agarre para días fríos.',
    destacado: true,
    nombre: 'Bota Páramo',
    categoria: 'hombre',
    precio: 68,
    tallas: [40, 41, 42, 43, 44],
    colores: [miel, cafe, negro],
    tipo: 'bota',
  },
  {
    id: 'sandalia-brisa',
    descripcion: 'Sandalia abierta y fresca, fácil de combinar.',
    destacado: true,
    nombre: 'Sandalia Brisa',
    categoria: 'mujer',
    precio: 24.9,
    tallas: [35, 36, 37, 38],
    colores: [beige, negro, rojo],
    tipo: 'sandalia',
  },
  {
    id: 'deportivo-nube',
    descripcion: 'Deportivo suave y liviano para el día a día.',
    nuevo: true,
    nombre: 'Deportivo Nube',
    categoria: 'mujer',
    precio: 39.9,
    tallas: [35, 36, 37, 38, 39],
    colores: [rosado, blanco, negro],
    tipo: 'deportivo',
  },
  {
    id: 'botin-niebla',
    descripcion: 'Botín sobrio que va bien con jean o vestido.',
    nuevo: true,
    nombre: 'Botín Niebla',
    categoria: 'mujer',
    precio: 58.5,
    tallas: [36, 37, 38, 39],
    colores: [cafe, negro],
    tipo: 'bota',
  },
  {
    id: 'mocasin-sereno',
    descripcion: 'Mocasín sin cordones, cómodo para jornadas largas.',
    nombre: 'Mocasín Sereno',
    categoria: 'mujer',
    precio: 36,
    tallas: [35, 37, 38, 39],
    colores: [rojo, beige, negro],
    tipo: 'formal',
  },
  {
    id: 'deportivo-saltarin',
    descripcion: 'Deportivo resistente para jugar y correr.',
    destacado: true,
    nombre: 'Deportivo Saltarín',
    categoria: 'nino',
    precio: 27.5,
    tallas: [26, 27, 28, 29, 30, 31],
    colores: [rojo, azul, verde],
    tipo: 'deportivo',
  },
  {
    id: 'escolar-recreo',
    descripcion: 'Zapato escolar sencillo y fácil de limpiar.',
    destacado: true,
    nombre: 'Zapato Escolar Recreo',
    categoria: 'nino',
    precio: 31.9,
    tallas: [28, 29, 30, 31, 32, 33],
    colores: [negro, cafe],
    tipo: 'formal',
  },
  {
    id: 'sandalia-chapoteo',
    descripcion: 'Sandalia liviana para el calor y las vacaciones.',
    nombre: 'Sandalia Chapoteo',
    categoria: 'nino',
    precio: 16.9,
    tallas: [24, 25, 26, 27, 28],
    colores: [azul, rosado, verde],
    tipo: 'sandalia',
  },
];

// ───────── Textos de ayuda ─────────

// Textos de ayuda. Todo es DE EJEMPLO: cada negocio debe poner sus propias condiciones y medidas.

export const pasos = [
  { titulo: 'Elige tu modelo', texto: 'Busca por talla, categoría o nombre y escoge el color que te gusta.' },
  { titulo: 'Arma tu bolsa', texto: 'Agrega todos los pares que quieras. Puedes cambiar las cantidades antes de enviar.' },
  { titulo: 'Envíalo por WhatsApp', texto: 'Tu pedido llega escrito. Ahí confirmamos disponibilidad, pago y envío.' },
];

// Largo del pie en centímetros. Valores referenciales.
export const guiaTallas = [
  {
    grupo: 'Niño',
    filas: [
      [24, 14.5], [25, 15.2], [26, 15.8], [27, 16.5], [28, 17.2],
      [29, 17.8], [30, 18.5], [31, 19.2], [32, 19.8], [33, 20.5],
    ],
  },
  {
    grupo: 'Adulto',
    filas: [
      [35, 21.8], [36, 22.5], [37, 23.2], [38, 23.8], [39, 24.5],
      [40, 25.2], [41, 25.8], [42, 26.5], [43, 27.2], [44, 27.8],
    ],
  },
];

export const comoMedir = [
  'Pon una hoja en el piso, contra la pared, y apoya el talón en la pared.',
  'Marca la punta del dedo más largo.',
  'Mide en centímetros desde el borde de la hoja hasta la marca. Repite con el otro pie y usa la medida mayor.',
];

export const preguntas = [
  {
    pregunta: '¿Hacen envíos?',
    respuesta: 'En este ejemplo, enviamos a todo el Ecuador. El costo y el tiempo de entrega se confirman por WhatsApp.',
  },
  {
    pregunta: '¿Cómo puedo pagar?',
    respuesta: 'En este ejemplo, por transferencia o contra entrega. En esta página no se hacen pagos.',
  },
  {
    pregunta: '¿Puedo cambiar la talla?',
    respuesta: 'En este ejemplo, tienes 8 días para cambiarla si el calzado no se ha usado y está en su caja.',
  },
  {
    pregunta: '¿El pedido queda reservado al enviarlo?',
    respuesta: 'No. Queda confirmado cuando te respondemos por WhatsApp que hay disponibilidad.',
  },
];
