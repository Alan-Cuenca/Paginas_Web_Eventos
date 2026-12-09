import { fotoProducto } from '../utils/fotos';
import Ilustracion from './Ilustracion';
import { altEjemplo } from '../../../plantilla/utils/texto';

const describir = (producto, color) => `${producto.nombre} en color ${color.nombre.toLowerCase()}`;

// Muestra la foto del producto o, mientras no exista, su dibujo en el color elegido.
export default function ImagenProducto({ producto, color = producto.colores[0], className = '' }) {
  const foto = fotoProducto(producto, color);
  const clases = `imagen-zapato aspect-5/4 w-full rounded-tarjeta object-cover ${className}`;

  if (!foto) {
    return (
      <Ilustracion
        tipo={producto.tipo}
        color={color.hex}
        descripcion={`Ilustración: ${describir(producto, color)}`}
        className={clases}
      />
    );
  }
  return (
    <img key={foto.src} src={foto.src} alt={altEjemplo(describir(producto, foto.color))} width="1000" height="800" loading="lazy" className={clases} />
  );
}
