// TEXTOS DE LA DEMO DE EVENTOS Y HOSPEDAJE. Condiciones, tarifas y reseñas son DE EJEMPLO.
import { negocio } from './datos';

export const pagina = {
  titulo: 'Valle Luciérnaga | Demo de eventos y hospedaje',
  descripcion: 'Demo de quinta de eventos con hospedaje: paquetes con capacidad, habitaciones, galería y cotización por WhatsApp.',
  color: '#1b1533',
};

export const consulta = `Hola ${negocio.nombre}, quiero saber si tienen una fecha libre.`;

export const enlaces = [
  { href: '#paquetes', texto: 'Paquetes' },
  { href: '#hospedaje', texto: 'Hospedaje' },
  { href: '#galeria', texto: 'Galería' },
  { href: '#contacto', texto: 'Llegar' },
];

export const accion = { href: '#cotizar', texto: 'Cotizar' };

export const columnasPie = [
  {
    titulo: 'Reservar',
    enlaces: [
      { href: '#paquetes', texto: 'Paquetes de eventos' },
      { href: '#hospedaje', texto: 'Habitaciones' },
      { href: '#cotizar', texto: 'Cotizar' },
    ],
  },
  {
    titulo: 'El lugar',
    enlaces: [
      { href: '#galeria', texto: 'Galería' },
      { href: '#preguntas', texto: 'Condiciones' },
      { href: '#contacto', texto: 'Cómo llegar' },
    ],
  },
];

export const barra = [
  { texto: 'Cotizar', icono: 'calendario', href: '#cotizar', destacada: true },
  { texto: 'Llamar', icono: 'telefono', llamar: true },
  { texto: 'Llegar', icono: 'mapa', mapa: negocio.mapaBusqueda },
];

export const portada = {
  titulo: 'Celebra mientras cae la tarde',
  texto: 'Jardín, casona y cuartos para quedarse. Dinos el día y cuántos son.',
  altPaisaje: 'Dibujo de un valle al atardecer, con montañas, una casona iluminada y luciérnagas',
};

export const barraCotizacion = { boton: 'Armar mi cotización' };

export const paquetes = {
  titulo: 'Paquetes para eventos',
  intro: 'Capacidad y precio de partida a la vista. Valores de ejemplo.',
  boton: 'Cotizar este paquete',
  destacado: 'Para fiestas medianas',
};

export const hospedaje = {
  titulo: 'Quédate a dormir',
  intro: 'Tarifas de ejemplo. Entrada desde las 14:00 y salida hasta las 11:00.',
  boton: 'Consultar',
};

export const galeria = { titulo: 'El lugar', intro: 'Imágenes de ejemplo para la demostración. Toca un lugar para encender sus luces.' };

export const cotizacion = {
  titulo: 'Cotiza tu fecha',
  intro: 'Con estos datos te respondemos si el día está libre y cuánto costaría.',
  saludo: `Hola ${negocio.nombre}, quiero una cotización:`,
  cierre: '¿Está libre esa fecha?',
  boton: 'Enviar la cotización por WhatsApp',
  notaPrecio: 'Referencial, sin alimentación. El valor final se confirma por escrito.',
  nota: 'Enviar la consulta no aparta la fecha.',
};

export const resenas = [
  { autor: 'Pareja de ejemplo', texto: 'Nos enviaron por escrito qué incluía el paquete antes de apartar la fecha.' },
  { autor: 'Huésped de ejemplo', texto: 'La cabaña estaba lista a la hora de entrada.' },
  { autor: 'Empresa de ejemplo', texto: 'Hicimos la reunión en el salón y el almuerzo en el jardín.' },
];

export const preguntas = {
  titulo: 'Condiciones y preguntas',
  intro: 'Condiciones de ejemplo para la demostración.',
  lista: [
    { pregunta: '¿Cómo aparto una fecha?', respuesta: 'Con un anticipo del 30 % y un acuerdo escrito. El saldo, una semana antes del evento.' },
    { pregunta: '¿Qué pasa si debo cancelar?', respuesta: 'Con más de 60 días de aviso se devuelve el anticipo; después, se puede cambiar de fecha una vez.' },
    { pregunta: '¿Hasta qué hora dura la fiesta?', respuesta: 'La música al aire libre termina a las 23:00. En el salón se puede seguir hasta la 01:00.' },
    { pregunta: '¿Puedo llevar mi propio servicio de comida?', respuesta: 'Sí. Hay una cocina de apoyo para quien prepare la comida.' },
    { pregunta: '¿Aceptan mascotas?', respuesta: 'En la casa familiar, avisando al reservar.' },
  ],
};
