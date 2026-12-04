// TEXTOS DE LA DEMO DE PASTELERÍA Y PANADERÍA. Las condiciones son DE EJEMPLO.
import { negocio } from './datos';

export const pagina = {
  titulo: 'Hornada | Demo de pastelería y panadería',
  descripcion: 'Demo de pastelería: arma tu pastel con fecha y porciones, mira el precio estimado y pide por WhatsApp.',
  color: '#dcecd0',
};

export const consulta = `Hola ${negocio.nombre}, tengo una consulta sobre un pedido.`;

export const enlaces = [
  { href: '#arma', texto: 'Tu pastel' },
  { href: '#vitrina', texto: 'Vitrina' },
  { href: '#horarios', texto: 'Horarios' },
  { href: '#contacto', texto: 'Contacto' },
];

export const columnasPie = [
  {
    titulo: 'Pedidos',
    enlaces: [
      { href: '#arma', texto: 'Arma tu pastel' },
      { href: '#vitrina', texto: 'Vitrina' },
      { href: '#tiempos', texto: 'Tiempos y anticipo' },
    ],
  },
  {
    titulo: 'Visítanos',
    enlaces: [
      { href: '#horarios', texto: 'Horarios y horneadas' },
      { href: '#preguntas', texto: 'Preguntas frecuentes' },
      { href: '#contacto', texto: 'Contacto' },
    ],
  },
];

export const portada = {
  titulo: 'Arma tu pastel y pídelo',
  texto: 'Elige tamaño, sabor y cobertura. Mira cómo queda y cuánto cuesta antes de escribirnos.',
};

export const armador = {
  saludo: `Hola ${negocio.nombre}, quiero encargar un pastel:`,
  cierre: '¿Me confirman si pueden para esa fecha?',
  boton: 'Pedir este pastel por WhatsApp',
  notaPrecio: 'El valor final se confirma según la decoración.',
  sinDedicatoria: 'Tu dedicatoria va aquí',
};

export const vitrina = {
  titulo: 'Recién salido a la vitrina',
  intro: 'Toca una foto para ver cómo es por dentro. Con “Pedir”, el mensaje sale escrito.',
  boton: 'Pedir',
};

export const tiempos = {
  titulo: 'Pide con tiempo',
  puntos: [
    { titulo: 'Pasteles a tu medida', texto: 'Se encargan con 2 días de anticipación.' },
    { titulo: 'Anticipo', texto: 'Con el 50 % por transferencia apartamos tu fecha. El resto, al recibir.' },
    { titulo: 'Entrega', texto: 'Retiras en el local o te lo llevamos dentro de la ciudad, con un costo que confirmamos antes.' },
  ],
  nota: 'Condiciones de ejemplo para la demostración.',
};

export const horarios = {
  titulo: 'Horarios y horneadas',
  horneadasTitulo: 'Pan recién salido',
  horneadas: [
    { hora: '07:00', que: 'Pan de yema y enrollados' },
    { hora: '11:00', que: 'Rollos de canela' },
    { hora: '17:00', que: 'Segunda horneada de pan' },
  ],
  nota: 'Horas de ejemplo.',
};

export const preguntas = {
  intro: 'Respuestas de ejemplo para la demostración.',
  lista: [
    {
      pregunta: '¿Trabajan con alergias?',
      respuesta: 'Cuéntanos cuál al pedir. En este ejemplo, todo se prepara en una cocina donde hay gluten, lácteos, huevo y frutos secos, así que no podemos asegurar que no haya trazas.',
    },
    {
      pregunta: '¿Puedo enviar una foto del diseño que quiero?',
      respuesta: 'Sí. Envíala en el mismo chat después del mensaje y te decimos si se puede y cuánto cambia el precio.',
    },
    {
      pregunta: '¿Y si necesito el pastel para mañana?',
      respuesta: 'Escríbenos: en este ejemplo, las tortas de la vitrina se pueden llevar el mismo día.',
    },
    {
      pregunta: '¿Puedo cancelar un encargo?',
      respuesta: 'En este ejemplo, hasta 48 horas antes de la entrega se devuelve el anticipo.',
    },
  ],
};
