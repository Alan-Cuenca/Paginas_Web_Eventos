// TEXTOS DE LA DEMO DE CLÍNICA DENTAL. Sin promesas de resultados. Las condiciones son DE EJEMPLO.
import { negocio } from './datos';

export const pagina = {
  titulo: 'Dental Alisio | Demo de clínica dental',
  descripcion: 'Demo de clínica dental: agenda tu cita por WhatsApp, conoce los servicios y qué pasa en la primera visita.',
  color: '#0f6e75',
};

export const consulta = `Hola ${negocio.nombre}, tengo una consulta.`;

export const enlaces = [
  { href: '#servicios', texto: 'Servicios' },
  { href: '#equipo', texto: 'Equipo' },
  { href: '#preguntas', texto: 'Preguntas' },
  { href: '#contacto', texto: 'Contacto' },
];

export const accion = { href: '#agendar', texto: 'Agendar' };

export const columnasPie = [
  {
    titulo: 'Atención',
    enlaces: [
      { href: '#agendar', texto: 'Agendar cita' },
      { href: '#servicios', texto: 'Servicios' },
      { href: '#primera-visita', texto: 'Primera visita' },
    ],
  },
  {
    titulo: 'La clínica',
    enlaces: [
      { href: '#equipo', texto: 'Equipo' },
      { href: '#preguntas', texto: 'Preguntas frecuentes' },
      { href: '#contacto', texto: 'Horarios y mapa' },
    ],
  },
];

export const barra = [
  { texto: 'Agendar', icono: 'calendario', href: '#agendar', destacada: true },
  { texto: 'Llamar', icono: 'telefono', llamar: true },
  { texto: 'Llegar', icono: 'mapa', mapa: negocio.mapaBusqueda },
];

export const portada = {
  titulo: 'Agenda tu cita dental sin esperar en el teléfono',
  texto: 'Elige el motivo, el día y la hora. Te confirmamos por WhatsApp y, en la consulta, te explicamos cada paso antes de hacerlo.',
};

// Las tres frases que llegan una tras otra en la portada y que ordenan cada servicio.
export const lema = ['Te lo contamos.', 'Te lo mostramos.', 'Lo hacemos juntos.'];

export const cita = {
  titulo: 'Agendar cita',
  saludo: `Hola ${negocio.nombre}, quiero agendar una cita:`,
  cierre: '¿Qué horas tienen disponibles?',
  boton: 'Pedir la cita por WhatsApp',
  nota: 'La cita queda confirmada cuando te respondemos. No envíes por aquí exámenes ni información médica delicada.',
};

export const servicios = {
  titulo: 'Servicios en palabras simples',
  intro: 'Cada servicio se explica en tres tiempos: te lo contamos, te lo mostramos y lo hacemos juntos. Toca «Cómo es» para verlo. El plan y el valor se definen después de revisarte; esto no reemplaza una consulta.',
  como: 'Cómo es',
  boton: 'Agendar',
};

// "icono": calendario, carta, chat o buscar (de la plantilla), o decidir (propio de la demo).
export const primeraVisita = {
  titulo: 'Cómo es tu primera cita',
  intro: 'Para que llegues sabiendo qué esperar. En cada paso puedes preguntar.',
  pasos: [
    { titulo: 'Pides tu cita', icono: 'calendario', texto: 'Eliges el motivo, el día y la hora. Te respondemos por WhatsApp y ahí queda confirmada.' },
    { titulo: 'Te recibimos', icono: 'carta', texto: 'Llenas una ficha corta con tus datos y lo que debamos saber de tu salud.' },
    { titulo: 'Conversamos', icono: 'chat', texto: 'Nos cuentas qué te trae y qué te preocupa. Puedes preguntar todo.' },
    { titulo: 'Revisamos', icono: 'buscar', texto: 'Miramos dientes y encías. Si hace falta una radiografía, te explicamos por qué antes.' },
    { titulo: 'Tú decides', icono: 'decidir', texto: 'Recibes las opciones y sus valores por escrito. No tienes que decidir ese mismo día.' },
  ],
  invitacion: {
    titulo: '¿Vienes por primera vez?',
    texto: 'Te llevamos al formulario con «primera visita» ya marcada. Solo eliges el motivo, el día y la hora.',
    boton: 'Agendar mi primera cita',
  },
};

export const urgencia = {
  titulo: '¿Un golpe, hinchazón o dolor fuerte?',
  texto: 'Llámanos para indicarte qué hacer. Si te cuesta respirar o tragar, no esperes: llama al 911 o ve a emergencias.',
  boton: 'Llamar a la clínica',
};

export const consultorio = {
  titulo: 'Conoce el consultorio antes de ir',
  intro: 'Verlo antes ayuda a llegar más tranquilo. Imágenes de ejemplo para la demostración: no es una clínica real.',
};

export const equipo = {
  titulo: 'Quién te atiende',
  intro: 'Personas inventadas para la demostración.',
};

export const preguntas = {
  intro: 'Respuestas de ejemplo para la demostración.',
  lista: [
    {
      pregunta: '¿Cuánto cuesta la primera visita?',
      respuesta: 'En este ejemplo, te confirmamos el valor por WhatsApp antes de agendar.',
    },
    {
      pregunta: '¿Atienden niños?',
      respuesta: 'En este ejemplo, desde los 4 años y siempre con una persona adulta responsable.',
    },
    {
      pregunta: '¿Puedo cambiar o cancelar mi cita?',
      respuesta: 'En este ejemplo, avísanos con 24 horas para darle el espacio a otra persona.',
    },
    {
      pregunta: '¿Me pueden diagnosticar por WhatsApp?',
      respuesta: 'No. Por chat solo coordinamos citas. Para saber qué tienes, hace falta revisarte en el consultorio.',
    },
  ],
};
