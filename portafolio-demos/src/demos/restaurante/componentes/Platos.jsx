import Seccion from '../../../plantilla/Seccion';
import { formatoPrecio } from '../../../plantilla/utils/formato';
import { rutaFoto } from '../../../plantilla/utils/fotos';
import { platos } from '../datos';
import { altEjemplo } from '../../../plantilla/utils/texto';

const destacados = platos.filter((p) => p.destacado);

// Mientras falte la foto de un plato, queda este plato vacío.
function PlatoVacio() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="aspect-square w-full bg-mantel">
      <circle cx="50" cy="50" r="34" fill="var(--color-campo)" />
      <circle cx="50" cy="50" r="26" fill="none" stroke="var(--color-superficie)" strokeWidth="3" />
    </svg>
  );
}

// Los platos que más se piden, con foto. La carta completa sigue siendo texto.
export default function Platos({ titulo, intro, vegetariano }) {
  return (
    <Seccion id="cocina" titulo={titulo} intro={intro}>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6">
        {destacados.map((p) => {
          const foto = rutaFoto('restaurante', p.id);
          return (
            <li key={p.id}>
              <article className="plato-foto flex h-full flex-col gap-2">
                <div className="overflow-hidden rounded-tarjeta bg-superficie">
                  {foto ? (
                    <img src={foto} alt={altEjemplo(p.nombre)} width="720" height="720" loading="lazy" className="aspect-square w-full object-cover" />
                  ) : (
                    <PlatoVacio />
                  )}
                </div>
                <h3 className="font-display text-lg leading-tight font-titulo text-balance md:text-xl">{p.nombre}</h3>
                <p className="text-sm text-tinta-suave">{p.descripcion}</p>
                <p className="mt-auto flex flex-wrap items-center gap-2">
                  <span className="font-display text-xl leading-none font-titulo tabular-nums">{formatoPrecio(p.precio)}</span>
                  {p.vegetariano && (
                    <span className="rounded-full border border-current px-2 text-sm font-semibold">{vegetariano}</span>
                  )}
                </p>
              </article>
            </li>
          );
        })}
      </ul>
    </Seccion>
  );
}
