import Miniatura from './Miniatura';

// Lo que la página principal muestra de esta demo.
export default {
  orden: 2,
  marca: 'Vaivén',
  // Ejemplo de lo que le llega al negocio por WhatsApp. Es ficticio.
  mensaje: 'Hola Vaivén, quiero el vestido en talla M, color vino. ¿Lo tienen?',
  // Colores de la lámina: los mismos de tema.css, para que se reconozca la demo.
  colores: {
    fondo: '#f6dde2',
    tinta: '#3d0f26',
    suave: '#6d3a52',
    accion: '#9e0e39',
    accionHover: '#7a0a2b',
    sobreAccion: '#ffffff',
  },
  rubro: 'Ropa y boutique',
  grupo: 'tiendas',
  descripcion: 'Muestra tu colección por talla y recibe pedidos con color incluido.',
  Miniatura,
};
