// TEXTOS DE LA DEMO DE ROPA Y BOUTIQUE. Las condiciones y medidas son DE EJEMPLO.
import { negocio } from './datos';

export const pagina = {
  titulo: 'Alba Cereza | Demo de boutique de ropa',
  descripcion: 'Demo de boutique: colección con filtros por talla, bolsa de pedido por WhatsApp y probador con cita.',
  color: '#f6dde2',
};

export const consulta = `Hola ${negocio.nombre}, quiero saber qué prendas tienen disponibles.`;

export const enlaces = [
  { href: '#catalogo', texto: 'Colección' },
  { href: '#probador', texto: 'Probador' },
  { href: '#guia-tallas', texto: 'Tallas' },
  { href: '#contacto', texto: 'Visítanos' },
];

export const columnasPie = [
  {
    titulo: 'Boutique',
    enlaces: [
      { href: '#inicio', texto: 'Perchero' },
      { href: '#catalogo', texto: 'Colección' },
      { href: '#guia-tallas', texto: 'Guía de tallas' },
    ],
  },
  {
    titulo: 'Visítanos',
    enlaces: [
      { href: '#probador', texto: 'Probador' },
      { href: '#preguntas', texto: 'Preguntas frecuentes' },
      { href: '#contacto', texto: 'Dirección y horario' },
    ],
  },
];

export const portada = {
  titulo: 'Estrena sin esperar una ocasión',
  texto: 'Pocas unidades de cada prenda. Desliza el perchero y toca la que te guste.',
  acciones: [
    { texto: 'Ver todas las prendas', href: '#catalogo' },
    { texto: 'Reservar el probador', href: '#probador', estilo: 'borde' },
  ],
};

export const catalogo = {
  titulo: 'La colección',
  intro: 'Elige tu talla y mira solo lo que te queda.',
};

export const probador = {
  titulo: 'Apártalo y pruébatelo',
  puntos: [
    { titulo: '3 prendas', texto: 'puedes apartar a la vez, sin pagar por adelantado.' },
    { titulo: '48 horas', texto: 'las guardamos con tu nombre antes de devolverlas al perchero.' },
    { titulo: '30 minutos', texto: 'de probador para ti, con cita por WhatsApp.' },
  ],
  boton: 'Reservar el probador por WhatsApp',
  mensaje: `Hola ${negocio.nombre}, quiero reservar el probador. ¿Qué horarios tienen libres?`,
  nota: 'Condiciones de ejemplo para la demostración.',
};

// Medidas del cuerpo en centímetros. Valores referenciales.
export const guiaTallas = {
  comoMedir: {
    titulo: 'Cómo tomarte las medidas',
    pasos: [
      'Usa una cinta métrica sobre ropa ligera, sin apretar.',
      'Busto: rodea la parte más ancha del pecho, con la cinta horizontal.',
      'Cintura: mide la parte más angosta del torso.',
      'Cadera: mide la parte más ancha, con los pies juntos.',
    ],
  },
  nota: 'Medidas referenciales de ejemplo. Cada prenda indica cómo calza; si dudas, escríbenos antes de pedir.',
  grupos: [
    {
      grupo: 'Blusas, vestidos y abrigos',
      columnas: ['Talla', 'Busto (cm)', 'Cintura (cm)'],
      filas: [
        ['XS', '80 a 84', '60 a 64'],
        ['S', '85 a 89', '65 a 69'],
        ['M', '90 a 95', '70 a 75'],
        ['L', '96 a 102', '76 a 82'],
        ['XL', '103 a 110', '83 a 90'],
      ],
    },
    {
      grupo: 'Faldas y pantalones',
      columnas: ['Talla', 'Cintura (cm)', 'Cadera (cm)'],
      filas: [
        ['XS', '60 a 64', '86 a 90'],
        ['S', '65 a 69', '91 a 95'],
        ['M', '70 a 75', '96 a 101'],
        ['L', '76 a 82', '102 a 108'],
        ['XL', '83 a 90', '109 a 116'],
      ],
    },
  ],
};

export const preguntas = {
  intro: 'Respuestas de ejemplo para la demostración.',
  lista: [
    {
      pregunta: '¿Cómo pago mi pedido?',
      respuesta: 'En este ejemplo, por transferencia o al retirar en la boutique. En esta página no se hacen pagos.',
    },
    {
      pregunta: '¿Puedo cambiar una prenda?',
      respuesta: 'En este ejemplo, tienes 8 días para cambiarla con sus etiquetas y sin uso.',
    },
    {
      pregunta: '¿Envían a otras ciudades?',
      respuesta: 'En este ejemplo, sí. El costo y el tiempo se confirman por WhatsApp antes de pagar.',
    },
    {
      pregunta: '¿Cómo sé que mi pedido es real?',
      respuesta: 'En un negocio real aquí van la dirección, el horario y los datos para verificar la cuenta antes de transferir.',
    },
  ],
};
