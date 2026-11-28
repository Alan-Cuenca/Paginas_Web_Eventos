// Textos de ayuda. Todo es DE EJEMPLO: cada negocio debe poner sus propias condiciones y medidas.

export const pasos = [
  { titulo: 'Elige tu modelo', texto: 'Busca por talla, categoría o nombre y escoge el color que te gusta.' },
  { titulo: 'Arma tu bolsa', texto: 'Agrega todos los pares que quieras. Puedes cambiar las cantidades antes de enviar.' },
  { titulo: 'Envíalo por WhatsApp', texto: 'Tu pedido llega escrito. Ahí confirmamos disponibilidad, pago y envío.' },
];

// Largo del pie en centímetros. Valores referenciales.
export const guiaTallas = [
  {
    grupo: 'Niño',
    filas: [
      [24, 14.5], [25, 15.2], [26, 15.8], [27, 16.5], [28, 17.2],
      [29, 17.8], [30, 18.5], [31, 19.2], [32, 19.8], [33, 20.5],
    ],
  },
  {
    grupo: 'Adulto',
    filas: [
      [35, 21.8], [36, 22.5], [37, 23.2], [38, 23.8], [39, 24.5],
      [40, 25.2], [41, 25.8], [42, 26.5], [43, 27.2], [44, 27.8],
    ],
  },
];

export const comoMedir = [
  'Pon una hoja en el piso, contra la pared, y apoya el talón en la pared.',
  'Marca la punta del dedo más largo.',
  'Mide en centímetros desde el borde de la hoja hasta la marca. Repite con el otro pie y usa la medida mayor.',
];

export const preguntas = [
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
];
