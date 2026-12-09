import Seccion from '../../../plantilla/Seccion';
import { rutaFoto } from '../../../plantilla/utils/fotos';
import { ambientes } from '../datos';
import { altEjemplo } from '../../../plantilla/utils/texto';

// Tres rincones del local. Sin la foto queda un bloque de color con el nombre.
export default function Lugar({ titulo, intro }) {
  return (
    <Seccion id="lugar" titulo={titulo} intro={intro} tono="superficie">
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
        {ambientes.map((a) => {
          const foto = rutaFoto('restaurante', a.id);
          return (
            <li key={a.id}>
              <figure>
                <div className="aspect-4/3 overflow-hidden rounded-tarjeta bg-mantel">
                  {foto && <img src={foto} alt={altEjemplo(`${a.nombre}: ${a.descripcion}`)} width="960" height="720" loading="lazy" className="size-full object-cover" />}
                </div>
                <figcaption className="mt-2">
                  <span className="block font-display text-xl leading-snug font-titulo">{a.nombre}</span>
                  <span className="text-tinta-suave">{a.descripcion}</span>
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
    </Seccion>
  );
}
