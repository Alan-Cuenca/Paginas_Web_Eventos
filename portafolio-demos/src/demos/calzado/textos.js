// TEXTOS DE LA DEMO DE CALZADO. Todo es DE EJEMPLO: cada negocio pone sus condiciones y medidas.
import { negocio } from './datos';

export const pagina = {
  titulo: 'Zancada | Demo de tienda de calzado',
  descripcion: 'Demo de tienda de calzado: busca por talla, arma tu bolsa y pide por WhatsApp.',
  color: '#14213d',
};

export const consulta = `Hola ${negocio.nombre}, tengo una consulta.`;

export const enlaces = [
  { href: '#catalogo', texto: 'Catálogo' },
  { href: '#como-pedir', texto: 'Cómo pedir' },
  { href: '#guia-tallas', texto: 'Tallas' },
  { href: '#contacto', texto: 'Contacto' },
];

export const columnasPie = [
  {
    titulo: 'Tienda',
    enlaces: [
      { href: '#catalogo', texto: 'Catálogo' },
      { href: '#categorias', texto: 'Categorías' },
      { href: '#nosotros', texto: 'Sobre nosotros' },
    ],
  },
  {
    titulo: 'Ayuda',
    enlaces: [
      { href: '#como-pedir', texto: 'Cómo pedir' },
      { href: '#guia-tallas', texto: 'Guía de tallas' },
      { href: '#preguntas', texto: 'Preguntas frecuentes' },
    ],
  },
];

export const portada = {
  titulo: 'Zapatos que siguen tu paso',
  texto: 'Para ir al trabajo, correr a la escuela o salir a pasear el fin de semana.',
  acciones: [
    { texto: 'Ver el catálogo', href: '#catalogo', estilo: 'acento' },
    { texto: 'Buscar mi talla', href: '#tallas', estilo: 'borde' },
  ],
  alt: 'Campaña de la nueva colección de calzado',
  altDibujos: 'Ilustración de cuatro modelos de la colección',
};

export const buscadorTalla = {
  titulo: '¿Qué talla calzas?',
  texto: 'Eliges talla y color, y tu pedido llega escrito a WhatsApp. Sin registros.',
};

export const titulos = {
  categorias: 'Para toda la familia',
  destacados: 'Lo nuevo y destacado',
  catalogo: 'Catálogo',
};

export const comoPedir = {
  titulo: 'Cómo pedir',
  puntos: [
    { titulo: 'Elige tu modelo', texto: 'Busca por talla, categoría o nombre y escoge el color que te gusta.' },
    { titulo: 'Arma tu bolsa', texto: 'Agrega todos los pares que quieras. Puedes cambiar las cantidades antes de enviar.' },
    { titulo: 'Envíalo por WhatsApp', texto: 'Tu pedido llega escrito. Ahí confirmamos disponibilidad, pago y envío.' },
  ],
};

const centimetros = new Intl.NumberFormat('es-EC', { minimumFractionDigits: 1 });
const medidas = (grupo, filas) => ({
  grupo,
  columnas: ['Talla', 'Largo del pie (cm)'],
  filas: filas.map(([talla, cm]) => [talla, centimetros.format(cm)]),
});

// Largo del pie en centímetros por talla. Valores referenciales:
// un negocio real debe usar la tabla de su proveedor.
export const largos = {
  nino: [
    [24, 14.5], [25, 15.2], [26, 15.8], [27, 16.5], [28, 17.2],
    [29, 17.8], [30, 18.5], [31, 19.2], [32, 19.8], [33, 20.5],
  ],
  adulto: [
    [35, 21.8], [36, 22.5], [37, 23.2], [38, 23.8], [39, 24.5],
    [40, 25.2], [41, 25.8], [42, 26.5], [43, 27.2], [44, 27.8],
  ],
};

export const guiaTallas = {
  intro: 'Apoya el talón, marca la punta y mide. La cuenta la hacemos aquí.',
  comoMedir: {
    titulo: 'Cómo medir tu pie',
    pasos: [
      'Pon una hoja en el piso, contra la pared, y apoya el talón en la pared.',
      'Marca la punta del dedo más largo.',
      'Mide en centímetros desde el borde de la hoja hasta la marca. Repite con el otro pie y usa la medida mayor.',
    ],
  },
  nota: 'Medidas referenciales de ejemplo: cada modelo puede variar. Si dudas, consúltanos antes de pedir.',
  grupos: [medidas('Niño', largos.nino), medidas('Adulto', largos.adulto)],
};

export const preguntas = {
  intro: 'Respuestas de ejemplo para la demostración.',
  lista: [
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
  ],
};

export const nosotros = {
  titulo: 'Sobre nosotros',
  parrafos: [
    `En ${negocio.nombre} creemos que un buen par de zapatos te acompaña todo el día: al trabajo, a la escuela o al paseo del fin de semana. Por eso escogemos modelos cómodos, resistentes y a un precio justo.`,
    'Somos un negocio de ejemplo: esta historia, los productos y los precios son ficticios y sirven para mostrarte cómo se puede ver tu propio catálogo en línea.',
  ],
};
