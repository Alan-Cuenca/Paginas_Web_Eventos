// TEXTOS DE LA DEMO DE BARBERÍA Y GIMNASIO. Condiciones y reseñas son DE EJEMPLO.
import { negocio } from './datos';

export const pagina = {
  titulo: 'Hierro y Navaja | Demo de barbería y gimnasio',
  descripcion: 'Demo de barbería y gimnasio: precios, planes, clases por día y reserva por WhatsApp.',
  color: '#141414',
};

export const consulta = `Hola ${negocio.nombre}, tengo una consulta.`;

const contacto = { href: '#contacto', texto: 'Contacto' };

// El menú, la barra del celular y el pie cambian con el área elegida.
export const porArea = {
  barberia: {
    enlaces: [
      { href: '#precios', texto: 'Precios' },
      { href: '#equipo', texto: 'Barberos' },
      { href: '#reserva', texto: 'Turno' },
      contacto,
    ],
    barra: [
      { texto: 'Turno', icono: 'calendario', href: '#reserva', destacada: true },
      { texto: 'Precios', icono: 'carta', href: '#precios' },
      { texto: 'Llamar', icono: 'telefono', llamar: true },
      { texto: 'Llegar', icono: 'mapa', mapa: negocio.mapaBusqueda },
    ],
  },
  gimnasio: {
    enlaces: [
      { href: '#planes', texto: 'Planes' },
      { href: '#clases', texto: 'Clases' },
      { href: '#reserva', texto: 'Probar' },
      contacto,
    ],
    barra: [
      { texto: 'Probar', icono: 'calendario', href: '#reserva', destacada: true },
      { texto: 'Planes', icono: 'carta', href: '#planes' },
      { texto: 'Llamar', icono: 'telefono', llamar: true },
      { texto: 'Llegar', icono: 'mapa', mapa: negocio.mapaBusqueda },
    ],
  },
};

export const columnasPie = [
  {
    titulo: 'El local',
    enlaces: [
      { href: '#inicio', texto: 'Elegir área' },
      { href: '#reserva', texto: 'Reservar' },
    ],
  },
  {
    titulo: 'Visítanos',
    enlaces: [
      { href: '#preguntas', texto: 'Preguntas frecuentes' },
      { href: '#contacto', texto: 'Horarios y mapa' },
    ],
  },
];

export const portada = {
  titulo: 'Corta o entrena. Es la misma esquina.',
  elige: 'Elige qué buscas',
};

// Dos fotos por área. Imágenes de ejemplo: la demo no es un local real.
export const local = {
  barberia: { titulo: 'Así es el puesto', intro: 'Mira dónde te sientas antes de ir. Imágenes de ejemplo para la demostración.' },
  gimnasio: { titulo: 'Así es la sala', intro: 'Mira dónde entrenas antes de ir. Imágenes de ejemplo para la demostración.' },
};

export const barberia = {
  precios: { titulo: 'La pizarra', intro: 'Precios de ejemplo, con la duración aproximada.' },
  equipo: { titulo: 'Quién corta', intro: 'Personas inventadas para la demostración.' },
  reserva: {
    titulo: 'Aparta tu turno',
    saludo: `Hola ${negocio.nombre}, quiero un turno en la barbería:`,
    cierre: '¿Está libre?',
    boton: 'Pedir turno por WhatsApp',
    nota: 'El turno queda apartado cuando te confirmamos.',
  },
};

export const gimnasio = {
  planes: { titulo: 'Planes claros', intro: 'Precios de ejemplo. Sin costo de inscripción en esta demostración.', boton: 'Elegir plan', destacado: 'El más completo para empezar' },
  clases: { titulo: 'Clases de la semana', intro: 'Empieza por la de hoy.', vacio: 'Este día no hay clases. Elige otro.' },
  reserva: {
    titulo: 'Prueba antes de pagar',
    saludo: `Hola ${negocio.nombre}, les escribo por el gimnasio:`,
    cierre: '¿Me confirman, por favor?',
    boton: 'Enviar por WhatsApp',
    nota: 'En este ejemplo, la primera clase de prueba no tiene costo. Si tienes una lesión o condición de salud, consulta antes con un profesional.',
  },
};

export const resenas = [
  { autor: 'Cliente de ejemplo, barbería', texto: 'Llegué a la hora que aparté y salí a tiempo para el trabajo.' },
  { autor: 'Socia de ejemplo, gimnasio', texto: 'Me explicaron cada ejercicio la primera semana.' },
  { autor: 'Cliente de ejemplo, combo', texto: 'Ver los precios en la pizarra antes de ir me ayudó a decidir.' },
];

export const preguntas = {
  intro: 'Respuestas de ejemplo para la demostración.',
  lista: [
    { pregunta: '¿Atienden sin turno?', respuesta: 'En este ejemplo, sí, si hay una silla libre. Con turno no esperas.' },
    { pregunta: '¿Qué llevo a la clase de prueba?', respuesta: 'Ropa cómoda, zapatos deportivos, toalla y agua.' },
    { pregunta: '¿Puedo pausar mi plan?', respuesta: 'En este ejemplo, hasta 15 días por trimestre, avisando antes.' },
    { pregunta: '¿Cómo se paga?', respuesta: 'En el local, en efectivo o transferencia. En esta página no se hacen pagos.' },
  ],
};
