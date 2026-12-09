import Miniatura from './Miniatura';

// Lo que la página principal muestra de esta demo.
export default {
  orden: 5,
  marca: 'Dental Alisio',
  // Ejemplo de lo que le llega al negocio por WhatsApp. Es ficticio.
  mensaje: 'Hola Dental Alisio, quiero agendar una limpieza el martes a las 10:00.',
  // Colores de la lámina: los mismos de tema.css, para que se reconozca la demo.
  colores: {
    fondo: '#ffffff',
    tinta: '#10343c',
    suave: '#43636a',
    accion: '#0f6e75',
    accionHover: '#0b565c',
    sobreAccion: '#ffffff',
  },
  rubro: 'Clínica dental',
  grupo: 'salud',
  descripcion: 'Tus pacientes eligen día y hora entre las libres, y cada servicio se explica en tres tiempos.',
  Miniatura,
};
