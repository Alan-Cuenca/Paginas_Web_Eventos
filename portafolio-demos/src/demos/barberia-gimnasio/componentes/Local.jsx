import Seccion from '../../../plantilla/Seccion';
import { rutaFoto } from '../../../plantilla/utils/fotos';
import { altEjemplo } from '../../../plantilla/utils/texto';
import { local } from '../datos';

// Dos fotos del local de cada área, sin personas. Sin ninguna foto, la sección no aparece.
export default function Local({ area, titulo, intro }) {
  const lugares = local[area].map((lugar) => ({ ...lugar, foto: rutaFoto('barberia-gimnasio', lugar.id) })).filter((lugar) => lugar.foto);
  if (lugares.length === 0) return null;

  return (
    <Seccion id="local" titulo={titulo} intro={intro} tono="campo">
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
        {lugares.map((lugar) => (
          <li key={lugar.id}>
            <figure>
              <div className="aspect-4/3 overflow-hidden rounded-tarjeta bg-superficie">
                <img
                  src={lugar.foto}
                  alt={altEjemplo(`${lugar.nombre}: ${lugar.descripcion}`)}
                  width="960"
                  height="720"
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover"
                />
              </div>
              <figcaption className="mt-3">
                <span className="block font-display text-xl leading-snug font-titulo">{lugar.nombre}</span>
                <span className="text-tinta-suave">{lugar.descripcion}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Seccion>
  );
}
