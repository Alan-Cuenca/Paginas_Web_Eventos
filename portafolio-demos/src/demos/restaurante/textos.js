// TEXTOS DE LA DEMO DE RESTAURANTE Y CAFETERÍA. Las condiciones son DE EJEMPLO.
import { negocio } from './datos';

export const pagina = {
  titulo: 'Fogón del Mirlo | Demo de restaurante y cafetería',
  descripcion: 'Demo de restaurante: carta con precios, estado de apertura, reserva por WhatsApp y cómo llegar.',
  color: '#17402f',
};

export const consulta = `Hola ${negocio.nombre}, tengo una consulta.`;

export const enlaces = [
  { href: '#carta', texto: 'Carta' },
  { href: '#reserva', texto: 'Reservar' },
  { href: '#preguntas', texto: 'Preguntas' },
  { href: '#llegar', texto: 'Cómo llegar' },
];

export const columnasPie = [
  {
    titulo: 'La casa',
    enlaces: [
      { href: '#carta', texto: 'Carta' },
      { href: '#reserva', texto: 'Reservar mesa' },
    ],
  },
  {
    titulo: 'Visítanos',
    enlaces: [
      { href: '#llegar', texto: 'Horarios y mapa' },
      { href: '#preguntas', texto: 'Preguntas frecuentes' },
    ],
  },
];

// Acciones de un toque en la barra inferior del celular.
export const barra = [
  { texto: 'Reservar', icono: 'calendario', href: '#reserva', destacada: true },
  { texto: 'Carta', icono: 'carta', href: '#carta' },
  { texto: 'Llamar', icono: 'telefono', llamar: true },
  { texto: 'Llegar', icono: 'mapa', mapa: negocio.mapaBusqueda },
];

export const portada = {
  titulo: 'Se come como en casa',
  texto: 'Desayunos, almuerzo del día y café recién pasado. Reserva tu mesa en menos de un minuto.',
  acciones: [
    { texto: 'Reservar mesa', href: '#reserva', estilo: 'acento' },
    { texto: 'Ver la carta', href: '#carta', estilo: 'borde' },
  ],
  altDibujo: 'Dibujo de una mesa servida vista desde arriba',
};

export const carta = {
  titulo: 'La carta',
  intro: 'Precios de ejemplo, en dólares.',
  delDia: {
    titulo: 'Almuerzo del día',
    texto: 'Sopa, segundo, jugo y postre. De martes a viernes, de 12:00 a 15:00.',
    precio: 4.5,
  },
  vegetariano: 'Vegetariano',
};

export const reserva = {
  titulo: 'Reserva tu mesa',
  intro: 'Completa los datos y envíalos por WhatsApp. No necesitas crear una cuenta.',
  saludo: `Hola ${negocio.nombre}, quiero reservar una mesa:`,
  cierre: '¿Me confirman, por favor?',
  boton: 'Pedir la reserva por WhatsApp',
  nota: 'La mesa queda reservada cuando te confirmamos por WhatsApp.',
};

export const preguntas = {
  intro: 'Respuestas de ejemplo para la demostración.',
  lista: [
    {
      pregunta: '¿Tienen opciones sin carne?',
      respuesta: 'Sí. En la carta van marcadas como “Vegetariano”. Si necesitas una opción vegana, avísanos al reservar.',
    },
    {
      pregunta: '¿Qué hago si tengo una alergia?',
      respuesta: 'Escríbela en la reserva y cuéntasela a quien te atienda. En este ejemplo, la cocina trabaja con gluten, lácteos, huevo y maní.',
    },
    {
      pregunta: '¿Hay parqueo?',
      respuesta: 'En este ejemplo, hay cinco puestos al frente del local, por orden de llegada.',
    },
    {
      pregunta: '¿Atienden grupos y cumpleaños?',
      respuesta: 'En este ejemplo, grupos de hasta 30 personas con tres días de aviso.',
    },
  ],
};

export const llegar = { titulo: 'Horarios y cómo llegar' };
