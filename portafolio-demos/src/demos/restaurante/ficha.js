import Miniatura from './Miniatura';

// Lo que la página principal muestra de esta demo.
export default {
  orden: 4,
  marca: 'Cazuela',
  // Ejemplo de lo que le llega al negocio por WhatsApp. Es ficticio.
  mensaje: 'Hola Cazuela, quiero reservar una mesa el sábado a las 19:30. Somos 4.',
  // Colores de la lámina: los mismos de tema.css, para que se reconozca la demo.
  colores: {
    fondo: '#f6ecd6',
    tinta: '#2a1d17',
    suave: '#5b4638',
    accion: '#a93d1a',
    accionHover: '#8a2f12',
    sobreAccion: '#ffffff',
  },
  rubro: 'Restaurante y cafetería',
  grupo: 'comida',
  descripcion: 'Arma tu almuerzo en pantalla, lee la carta con precios y reserva tu mesa con sillas que aparecen.',
  Miniatura,
};
