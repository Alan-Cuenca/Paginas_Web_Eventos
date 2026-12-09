import Miniatura from './Miniatura';

// Lo que la página principal muestra de esta demo.
export default {
  orden: 3,
  marca: 'Hornada',
  // Ejemplo de lo que le llega al negocio por WhatsApp. Es ficticio.
  mensaje: 'Hola Hornada, quiero encargar un pastel de 20 porciones para el sábado. Sin nueces.',
  // Colores de la lámina: los mismos de tema.css, para que se reconozca la demo.
  colores: {
    fondo: '#dcecd0',
    tinta: '#3b1f16',
    suave: '#62443a',
    accion: '#ad124c',
    accionHover: '#8a0d3c',
    sobreAccion: '#ffffff',
  },
  rubro: 'Pastelería y panadería',
  grupo: 'comida',
  descripcion: 'Recibe encargos de tortas con fecha, porciones y alergias ya escritas.',
  Miniatura,
};
