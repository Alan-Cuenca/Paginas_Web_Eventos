// DATOS DE LA DEMO DE CALZADO: negocio, catálogo y filtros. Los textos están en textos.js.
// Todo es ficticio: reemplázalo por los datos del cliente.

// ───────── Negocio ─────────

export const negocio = {
  nombre: 'Calzado Demo',
  logo: '/calzado/favicon.svg',
  lema: 'Pasos cómodos para toda la familia',
  // Franja superior.
  aviso: 'Demo con datos ficticios.',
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

// ───────── Filtros ─────────

export const deCategoria = (categoria) =>
  categoria === 'todos' ? productos : productos.filter((p) => p.categoria === categoria);

export const tallasDe = (lista) => [...new Set(lista.flatMap((p) => p.tallas))].sort((a, b) => a - b);

export const filtros = [
  {
    id: 'q',
    etiqueta: 'Buscar por nombre o color',
    tipo: 'busqueda',
    ejemplo: 'Ejemplo: bota café…',
    texto: (p) => `${p.nombre} ${p.colores.map((c) => c.nombre).join(' ')}`,
  },
  {
    id: 'categoria',
    etiqueta: 'Categoría',
    tipo: 'chips',
    porDefecto: 'todos',
    opciones: categorias,
    coincide: (p, valor) => p.categoria === valor,
  },
  {
    id: 'tipo',
    etiqueta: 'Tipo',
    tipo: 'lista',
    porDefecto: 'todos',
    opciones: tipos,
    coincide: (p, valor) => p.tipo === valor,
  },
  {
    id: 'talla',
    etiqueta: 'Talla',
    tipo: 'lista',
    // Solo las tallas que existen en la categoría elegida.
    opciones: (valores) => [
      { id: '', nombre: 'Todas' },
      ...tallasDe(deCategoria(valores.categoria)).map((t) => ({ id: t, nombre: `Talla ${t}` })),
    ],
    coincide: (p, valor) => p.tallas.includes(Number(valor)),
  },
];
