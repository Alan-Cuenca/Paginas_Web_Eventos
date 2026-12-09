import Miniatura from './Miniatura';

// Lo que la página principal muestra de esta demo.
export default {
  orden: 1,
  marca: 'Zancada',
  // Ejemplo de lo que le llega al negocio por WhatsApp. Es ficticio.
  mensaje: 'Hola Zancada, quiero unos botines en talla 38, color café.',
  // Colores de la lámina: los mismos de tema.css, para que se reconozca la demo.
  colores: {
    fondo: '#ffffff',
    tinta: '#14213d',
    suave: '#4b5870',
    accion: '#14213d',
    accionHover: '#4b5870',
    sobreAccion: '#ffffff',
  },
  rubro: 'Calzado',
  grupo: 'tiendas',
  descripcion: 'Tus clientes buscan por talla y te envían el pedido completo por WhatsApp.',
  Miniatura,
};
