import Miniatura from './Miniatura';

// Lo que la página principal muestra de esta demo.
export default {
  orden: 7,
  marca: 'Valle Luciérnaga',
  // Ejemplo de lo que le llega al negocio por WhatsApp. Es ficticio.
  mensaje: 'Hola Valle Luciérnaga, quiero una cotización para una boda de 80 personas en marzo.',
  // Colores de la lámina: los mismos de tema.css, para que se reconozca la demo.
  colores: {
    fondo: '#f3f1f7',
    tinta: '#231c3d',
    suave: '#524a70',
    accion: '#4a2f7c',
    accionHover: '#382260',
    sobreAccion: '#ffffff',
  },
  rubro: 'Eventos y hospedaje',
  grupo: 'eventos',
  descripcion: 'Muestra paquetes y habitaciones, y recibe cotizaciones con fecha y número de personas.',
  Miniatura,
};
