import Miniatura from './Miniatura';

// Lo que la página principal muestra de esta demo.
export default {
  orden: 6,
  marca: 'Hierro y Navaja',
  // Ejemplo de lo que le llega al negocio por WhatsApp. Es ficticio.
  mensaje: 'Hola Hierro y Navaja, quiero un corte con barba el viernes a las 17:00.',
  // Colores de la lámina: los mismos de tema.css, para que se reconozca la demo.
  colores: {
    fondo: '#d9d8d2',
    tinta: '#141414',
    suave: '#3d3c38',
    accion: '#ff5a1f',
    accionHover: '#ff7a47',
    sobreAccion: '#141414',
  },
  rubro: 'Barbería y gimnasio',
  grupo: 'salud',
  descripcion: 'Precios y planes a la vista, turno con día y hora entre las libres, y clases por día.',
  Miniatura,
};
