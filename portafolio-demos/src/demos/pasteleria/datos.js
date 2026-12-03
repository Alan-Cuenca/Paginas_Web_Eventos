// DATOS DE LA DEMO DE PASTELERÍA. Todo es ficticio: reemplázalo por los datos del cliente.

export const negocio = {
  nombre: 'Miga Lunera',
  lema: 'Horneado del día, hecho con calma',
  aviso: 'Demo con datos ficticios.',
  portada: {
    titulo: 'Arma tu pastel y pídelo',
    texto: 'Elige tamaño, sabor y cobertura. Mira cómo queda y cuánto cuesta antes de escribirnos.',
  },
  direccion: 'Calle Inventada 210 y Av. de Prueba, Ambato',
  horario: 'Todos los días, de 08:00 a 20:00',
  correo: 'pedidos@migalunera.example',
  // Texto que busca el mapa de Google. Es una ubicación de ejemplo.
  mapaBusqueda: 'Ambato, Ecuador',
};

// ───────── Arma tu pastel ─────────

// Días mínimos entre el pedido y la entrega.
export const DIAS_ANTICIPACION = 2;
export const MAXIMO_DEDICATORIA = 30;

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

// ───────── Vitrina ─────────

export const categorias = [
  { id: 'todo', nombre: 'Todo' },
  { id: 'tortas', nombre: 'Tortas' },
  { id: 'cupcakes', nombre: 'Cupcakes' },
  { id: 'galletas', nombre: 'Galletas' },
  { id: 'panaderia', nombre: 'Panadería' },
];

// "dibujo" puede ser: torta, pie, cupcake, galleta, alfajor o rollo.
// Para usar una foto, guárdala en public/pasteleria/fotos/<id>.webp (cuadrada).
export const productos = [
  { id: 'torta-limon', nombre: 'Torta Nube de limón', categoria: 'tortas', dibujo: 'torta', hex: '#f6dd6a', precio: 22, unidad: '10 porciones', descripcion: 'Bizcocho suave con crema de limón.' },
  { id: 'torta-mora', nombre: 'Torta Selva de mora', categoria: 'tortas', dibujo: 'torta', hex: '#8e3a6b', precio: 24.5, unidad: '10 porciones', descripcion: 'Chocolate húmedo con relleno de mora.' },
  { id: 'pie-maracuya', nombre: 'Pie de maracuyá', categoria: 'tortas', dibujo: 'pie', hex: '#f4b53f', precio: 16, unidad: '8 porciones', descripcion: 'Base crocante y relleno ácido.' },
  { id: 'cupcakes-surtidos', nombre: 'Cupcakes surtidos', categoria: 'cupcakes', dibujo: 'cupcake', hex: '#e46a93', precio: 12, unidad: 'Caja de 6', descripcion: 'Tres sabores con crema batida.' },
  { id: 'cupcakes-fiesta', nombre: 'Cupcakes de fiesta', categoria: 'cupcakes', dibujo: 'cupcake', hex: '#a9c673', precio: 22.5, unidad: 'Caja de 12', descripcion: 'Decorados con los colores que elijas.' },
  { id: 'galletas-luna', nombre: 'Galletas Luna', categoria: 'galletas', dibujo: 'galleta', hex: '#e9bd77', precio: 14, unidad: 'Caja de 12', descripcion: 'De mantequilla, decoradas a mano.' },
  { id: 'alfajores', nombre: 'Alfajores de la casa', categoria: 'galletas', dibujo: 'alfajor', hex: '#b9722f', precio: 9, unidad: 'Caja de 8', descripcion: 'Con manjar y coco rallado.' },
  { id: 'rollos-canela', nombre: 'Rollos de canela', categoria: 'panaderia', dibujo: 'rollo', hex: '#d39449', precio: 10.5, unidad: 'Caja de 4', descripcion: 'Esponjosos y con glaseado.' },
];

// Tiempos de entrega. Condiciones DE EJEMPLO.
export const tiempos = [
  { que: 'Pasteles a tu medida', cuando: 'Pídelos con 2 días de anticipación.' },
  { que: 'Productos de la vitrina', cuando: 'El mismo día, hasta que se agoten.' },
  { que: 'Entrega a domicilio', cuando: 'Dentro de la ciudad. El costo se confirma por WhatsApp.' },
];
