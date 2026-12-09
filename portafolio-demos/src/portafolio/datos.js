// Textos de la página principal. Las láminas de las demos salen solas de src/demos/<rubro>/ficha.js.
export const portafolio = {
  nombre: 'Alan Puruncajas',
  oficio: 'desarrollador full-stack en Ambato',
  titulo: 'Tu negocio en línea, con los pedidos en',
  destacado: 'WhatsApp',
  texto: 'Mira cómo podría verse la página de tu negocio. Cada demo funciona en el celular y deja el mensaje ya escrito.',
  boton: 'Contactarme por WhatsApp',
  mensaje: 'Hola Alan, vi tus demos y quiero una página web para mi negocio.',
  mensajes: {
    titulo: 'Así podrían llegarte los mensajes',
    ejemplos: [
      'Hola, quiero los botines en talla 38, color café.',
      'Reserva para el viernes a las 20:00, somos 4.',
      'Necesito cita para una limpieza el martes en la mañana.',
    ],
  },
  demos: {
    titulo: 'Demos por rubro',
    intro: 'Baja para verlas una por una o salta con los números. Las marcas, productos, precios y direcciones son ficticios.',
    boton: 'Ver demo',
    ejemplo: 'Ejemplo de mensaje',
    indice: 'Índice de demos',
  },
  servicio: {
    titulo: 'Qué incluye mi servicio',
    puntos: [
      { titulo: 'Diseño según tu rubro', texto: 'Secciones, colores y letras pensados para lo que busca tu cliente.' },
      { titulo: 'Primero el celular', texto: 'Botones grandes y texto fácil de leer, también en la computadora.' },
      { titulo: 'Mensajes listos', texto: 'Pedidos, reservas, citas o cotizaciones llegan a tu WhatsApp con los datos escritos.' },
      { titulo: 'Lo que preguntan antes de ir', texto: 'Precios, horarios, mapa y preguntas frecuentes, según lo que necesite tu negocio.' },
    ],
  },
  cierre: {
    titulo: '¿Quieres una así para tu negocio?',
    texto: 'Cuéntame qué vendes y qué demo te gustó.',
  },
};

// Grupos del índice de demos. El "grupo" de cada ficha debe estar en esta lista.
export const grupos = [
  { id: 'tiendas', nombre: 'Tiendas' },
  { id: 'comida', nombre: 'Comida' },
  { id: 'salud', nombre: 'Salud y cuidado' },
  { id: 'eventos', nombre: 'Eventos' },
];
