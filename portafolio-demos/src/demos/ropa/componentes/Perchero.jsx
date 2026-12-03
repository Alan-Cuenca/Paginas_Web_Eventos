import { formatoPrecio } from '../../../plantilla/utils/formato';
import { negocio, prendas } from '../datos';
import Prenda from './Prenda';

const estiloBoton = 'flex min-h-12 items-center justify-center border border-tinta px-6 font-semibold';

// Portada: un perchero que la persona desliza. Cada prenda abre su detalle.
export default function Perchero({ onAbrir }) {
  return (
    <section id="inicio" aria-labelledby="titulo-inicio" className="pt-8 pb-8 md:pt-16">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h1 id="titulo-inicio" className="font-display text-5xl leading-[1.05] font-titulo text-balance md:text-7xl">
          {negocio.portada.titulo}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-balance text-tinta-suave">{negocio.portada.texto}</p>
        <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
          <a href="#catalogo" className={`${estiloBoton} bg-tinta text-white hover:bg-accion active:bg-accion`}>
            Ver todas las prendas
          </a>
          <a href="#probador" className={`${estiloBoton} hover:bg-superficie active:bg-superficie`}>
            Reservar el probador
          </a>
        </div>
      </div>

      <ul
        aria-label="Perchero de prendas"
        className="mt-8 flex snap-x overflow-x-auto pb-4 md:mt-12"
      >
        {prendas.map((p) => (
          <li key={p.id} className="w-40 shrink-0 snap-start md:w-60">
            <button
              type="button"
              onClick={() => onAbrir(p)}
              className="group block w-full cursor-pointer -outline-offset-4"
            >
              {/* La prenda se balancea desde el gancho al pasar el cursor. */}
              <Prenda
                prenda={p}
                colgada
                className="origin-top transition-transform duration-300 group-hover:rotate-2 group-active:rotate-2 motion-reduce:transition-none motion-reduce:group-hover:rotate-0"
              />
              <span className="mx-2 block border border-tinta bg-superficie px-2 py-2">
                <span className="block font-display text-base leading-tight font-titulo">{p.nombre}</span>
                <span className="block text-sm font-semibold tabular-nums">{formatoPrecio(p.precio)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
