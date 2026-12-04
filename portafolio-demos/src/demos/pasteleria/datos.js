// DATOS DE LA DEMO DE PASTELERÍA Y PANADERÍA: negocio, pastel a medida, vitrina y filtros.
// Los textos están en textos.js. Todo es ficticio: reemplázalo por los datos del cliente.

export const negocio = {
  nombre: 'Hornada',
  logo: '/pasteleria/favicon.svg',
  lema: 'Horneado del día, hecho con calma',
  aviso: 'Demo con datos ficticios y fotos creadas con IA.',
  direccion: 'Calle Inventada 210 y Av. de Prueba, Ambato',
  horario: 'Todos los días, de 08:00 a 20:00',
  // Franjas por día para el aviso "Abierto ahora". 0 es domingo.
  semana: Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((dia) => [dia, [['08:00', '20:00']]])),
  correo: 'pedidos@hornada.example',
  // Texto que busca el mapa de Google. Es una ubicación de ejemplo.
  mapaBusqueda: 'Ambato, Ecuador',
};

// ───────── Arma tu pastel ─────────

// Días mínimos entre el pedido y la entrega.
export const DIAS_ANTICIPACION = 2;

export const tamanos = [
  { id: 'pequeno', nombre: 'Pequeño', porciones: 8, pisos: 1, precio: 18 },
  { id: 'mediano', nombre: 'Mediano', porciones: 16, pisos: 2, precio: 29 },
  { id: 'grande', nombre: 'Grande', porciones: 30, pisos: 3, precio: 46 },
];

// "extra" es lo que se suma al precio del tamaño.
export const sabores = [
  { id: 'vainilla', nombre: 'Vainilla', hex: '#f2d38e', extra: 0 },
  { id: 'chocolate', nombre: 'Chocolate', hex: '#7a4630', extra: 0 },
  { id: 'naranja', nombre: 'Naranja', hex: '#f0a355', extra: 0 },
  { id: 'terciopelo', nombre: 'Terciopelo rojo', hex: '#a83442', extra: 3 },
];

export const coberturas = [
  { id: 'crema', nombre: 'Crema', hex: '#fff7e3', extra: 0 },
  { id: 'frambuesa', nombre: 'Frambuesa', hex: '#e46a93', extra: 0 },
  { id: 'cacao', nombre: 'Cacao', hex: '#4a2819', extra: 2 },
  { id: 'pistacho', nombre: 'Pistacho', hex: '#a9c673', extra: 3 },
];

const elegido = (lista, id) => lista.find((o) => o.id === id);

// Lo que se está armando, a partir de los valores del formulario.
export const pastelElegido = (valores) => ({
  tamano: elegido(tamanos, valores.tamano),
  sabor: elegido(sabores, valores.sabor),
  cobertura: elegido(coberturas, valores.cobertura),
});

export function precioPastel(valores) {
  const { tamano, sabor, cobertura } = pastelElegido(valores);
  return tamano.precio + sabor.extra + cobertura.extra;
}

export const camposPastel = [
  {
    id: 'tamano',
    etiqueta: 'Tamaño',
    tipo: 'opciones',
    requerido: true,
    porDefecto: 'mediano',
    opciones: tamanos.map((t) => ({
      id: t.id,
      nombre: t.nombre,
      detalle: `${t.porciones} porciones`,
      resumen: `${t.nombre.toLowerCase()}, ${t.porciones} porciones`,
    })),
  },
  { id: 'sabor', etiqueta: 'Sabor', tipo: 'opciones', requerido: true, porDefecto: 'vainilla', opciones: sabores },
  { id: 'cobertura', etiqueta: 'Cobertura', tipo: 'opciones', requerido: true, porDefecto: 'frambuesa', opciones: coberturas },
  { id: 'dedicatoria', etiqueta: 'Dedicatoria', tipo: 'texto', maximo: 30, ejemplo: 'Ejemplo: ¡Feliz cumple, Sami!', ayuda: 'Hasta 30 letras.' },
  { id: 'alergias', etiqueta: '¿Alguna alergia?', resumen: 'Alergias', tipo: 'texto', maximo: 80, ejemplo: 'Ejemplo: nueces' },
  {
    id: 'fecha',
    etiqueta: '¿Para qué día?',
    resumen: 'Fecha de entrega',
    tipo: 'fecha',
    requerido: true,
    anticipacion: DIAS_ANTICIPACION,
    ayuda: `Con ${DIAS_ANTICIPACION} días de anticipación.`,
  },
];

// ───────── Vitrina ─────────

export const categorias = [
  { id: 'todo', nombre: 'Todo' },
  { id: 'panaderia', nombre: 'Panadería' },
  { id: 'tortas', nombre: 'Tortas' },
  { id: 'cupcakes', nombre: 'Cupcakes' },
  { id: 'galletas', nombre: 'Galletas' },
];

// Fotos cuadradas en public/pasteleria/fotos: <id>.webp y, por dentro, <id>-dentro.webp.
// Sin foto se ve un dibujo; "dibujo" puede ser: torta, pie, cupcake, galleta, alfajor o rollo.
export const productos = [
  { id: 'rollos-canela', nombre: 'Rollos de canela', categoria: 'panaderia', dibujo: 'rollo', hex: '#d39449', precio: 10.5, unidad: 'Caja de 4', descripcion: 'Esponjosos y con glaseado.' },
  { id: 'pan-yema', nombre: 'Pan de yema', categoria: 'panaderia', dibujo: 'rollo', hex: '#e8b04b', precio: 3, unidad: 'Funda de 8', descripcion: 'Suave, para el café de la tarde.' },
  { id: 'torta-limon', nombre: 'Torta Nube de limón', categoria: 'tortas', dibujo: 'torta', hex: '#f6dd6a', precio: 22, unidad: '10 porciones', descripcion: 'Bizcocho suave con crema de limón.' },
  { id: 'torta-mora', nombre: 'Torta Selva de mora', categoria: 'tortas', dibujo: 'torta', hex: '#8e3a6b', precio: 24.5, unidad: '10 porciones', descripcion: 'Chocolate húmedo con relleno de mora.' },
  { id: 'pie-maracuya', nombre: 'Pie de maracuyá', categoria: 'tortas', dibujo: 'pie', hex: '#f4b53f', precio: 16, unidad: '8 porciones', descripcion: 'Base crocante y relleno ácido.' },
  { id: 'cupcakes-surtidos', nombre: 'Cupcakes surtidos', categoria: 'cupcakes', dibujo: 'cupcake', hex: '#e46a93', precio: 12, unidad: 'Caja de 6', descripcion: 'Tres sabores con crema batida.' },
  { id: 'cupcakes-fiesta', nombre: 'Cupcakes de fiesta', categoria: 'cupcakes', dibujo: 'cupcake', hex: '#a9c673', precio: 22.5, unidad: 'Caja de 12', descripcion: 'Decorados con los colores que elijas.' },
  { id: 'galletas-luna', nombre: 'Galletas Luna', categoria: 'galletas', dibujo: 'galleta', hex: '#e9bd77', precio: 14, unidad: 'Caja de 12', descripcion: 'De mantequilla, decoradas a mano.' },
  { id: 'alfajores', nombre: 'Alfajores de la casa', categoria: 'galletas', dibujo: 'alfajor', hex: '#b9722f', precio: 9, unidad: 'Caja de 8', descripcion: 'Con manjar y coco rallado.' },
];

export const filtros = [
  {
    id: 'categoria',
    etiqueta: 'Categoría',
    tipo: 'chips',
    porDefecto: 'todo',
    opciones: categorias,
    coincide: (p, valor) => p.categoria === valor,
  },
];
