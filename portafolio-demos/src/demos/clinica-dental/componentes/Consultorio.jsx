import Seccion from '../../../plantilla/Seccion';
import { rutaFoto } from '../../../plantilla/utils/fotos';
import { altEjemplo } from '../../../plantilla/utils/texto';
import { consultorio } from '../datos';

// Tres rincones del consultorio, sin personas: es el «te lo mostramos» de la clínica.
// Solo se dibujan los que tienen foto; sin ninguna, la sección no aparece.
export default function Consultorio({ titulo, intro }) {
  const lugares = consultorio.map((lugar) => ({ ...lugar, foto: rutaFoto('clinica-dental', lugar.id) })).filter((lugar) => lugar.foto);
  if (lugares.length === 0) return null;

  return (
    <Seccion id="consultorio" titulo={titulo} intro={intro}>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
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
