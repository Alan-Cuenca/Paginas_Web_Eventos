// TEXTOS DE LA DEMO DE RESTAURANTE Y CAFETERÍA. Las condiciones son DE EJEMPLO.
import { negocio } from './datos';

export const pagina = {
  titulo: 'Cazuela | Demo de restaurante y cafetería',
  descripcion: 'Demo de restaurante: arma tu almuerzo, mira la carta con precios, reserva por WhatsApp y llega fácil.',
  color: '#f6ecd6',
};

export const consulta = `Hola ${negocio.nombre}, tengo una consulta.`;

export const enlaces = [
  { href: '#almuerzo', texto: 'Almuerzo' },
  { href: '#carta', texto: 'Carta' },
  { href: '#reserva', texto: 'Reservar' },
  { href: '#llegar', texto: 'Cómo llegar' },
];

export const columnasPie = [
  {
    titulo: 'La casa',
    enlaces: [
      { href: '#almuerzo', texto: 'Arma tu almuerzo' },
      { href: '#carta', texto: 'Carta' },
      { href: '#reserva', texto: 'Reservar mesa' },
    ],
  },
  {
    titulo: 'Visítanos',
    enlaces: [
      { href: '#lugar', texto: 'El lugar' },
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
  titulo: 'La mesa ya está servida',
  texto: 'Cocina de olla, desayunos y café recién pasado. Arma tu almuerzo o reserva tu mesa en menos de un minuto.',
  acciones: [
    { texto: 'Arma tu almuerzo', href: '#almuerzo', estilo: 'acento' },
    { texto: 'Reservar mesa', href: '#reserva', estilo: 'borde' },
  ],
  altFoto: 'Cazuela de barro con un guiso humeante de pollo y papas, y una cuchara de madera',
};

export const almuerzo = {
  titulo: 'Arma tu almuerzo',
  intro: 'Sopa, segundo, jugo y postre. Mira cómo se sirve y pídelo por WhatsApp para comer aquí o llevar.',
  boton: 'Pedir el almuerzo por WhatsApp',
  saludo: `Hola ${negocio.nombre}, quiero pedir un almuerzo:`,
  cierre: '¿Me confirman, por favor?',
  nota: 'Almuerzo de martes a viernes, de 12:00 a 15:00. El pedido queda listo cuando lo confirmamos por WhatsApp.',
  altPlato: 'Plato visto desde arriba con la sopa, el segundo, el jugo y el postre que elegiste',
};

export const cocina = {
  titulo: 'De la cocina',
  intro: 'Seis platos que se piden mucho. Precios de ejemplo, en dólares.',
};

export const carta = {
  titulo: 'La carta',
  intro: 'Toda la carta, en texto y con precios.',
  vegetariano: 'Vegetariano',
};

export const lugar = {
  titulo: 'El lugar',
  intro: 'Un salón, una terraza y un rincón para el café.',
};

export const reserva = {
  titulo: 'Reserva tu mesa',
  intro: 'Completa los datos y envíalos por WhatsApp. No necesitas crear una cuenta.',
  saludo: `Hola ${negocio.nombre}, quiero reservar una mesa:`,
  cierre: '¿Me confirman, por favor?',
  boton: 'Pedir la reserva por WhatsApp',
  nota: 'La mesa queda reservada cuando te confirmamos por WhatsApp.',
  altMesa: (personas, zona) => `Mesa redonda con ${personas} ${personas === 1 ? 'silla' : 'sillas'}, en ${zona}`,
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
