import { categorias } from '../datos';
import { negocio } from '../datos';
import { deCategoria, filtrar, tallasDe } from '../utils/useFiltros';
import Opcion from '../../../plantilla/Opcion';
import ReglaTallas from './ReglaTallas';

function textoBoton(cantidad, talla) {
  const modelos = cantidad === 1 ? 'modelo' : 'modelos';
  return talla ? `Ver ${cantidad} ${modelos} en talla ${talla}` : `Ver ${cantidad} ${modelos}`;
}

export default function BuscadorTalla({ filtros }) {
  const { categoria, talla, cambiarCategoria, cambiarTalla } = filtros;
  const cantidad = filtrar(filtros).length;

  return (
    <section id="tallas" aria-labelledby="titulo-tallas" className="py-8 md:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 id="titulo-tallas" className="font-display text-5xl leading-none font-bold text-balance md:text-6xl">
          ¿Qué talla calzas?
        </h2>
        <fieldset className="mt-6">
          <legend className="sr-only">¿Para quién es?</legend>
          <div className="flex flex-wrap gap-2">
            {categorias.map((c) => (
              <Opcion
                key={c.id}
                name="regla-categoria"
                value={c.id}
                checked={categoria === c.id}
                onChange={() => cambiarCategoria(c.id)}
              >
                {c.nombre}
              </Opcion>
            ))}
          </div>
        </fieldset>
      </div>

      <ReglaTallas tallas={tallasDe(deCategoria(categoria))} talla={talla} onChange={cambiarTalla} />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <a
            href="#catalogo"
            className="flex min-h-12 items-center justify-center rounded-xl bg-tinta px-6 text-lg font-bold text-white tabular-nums hover:bg-tinta-suave active:bg-tinta-suave"
          >
            {textoBoton(cantidad, talla)}
          </a>
          {talla && (
            <button
              type="button"
              onClick={() => cambiarTalla(null)}
              className="min-h-11 cursor-pointer rounded-xl px-4 font-semibold underline hover:bg-superficie active:bg-superficie"
            >
              Ver todas las tallas
            </button>
          )}
        </div>
        <p className="mt-4 max-w-prose text-tinta-suave">{negocio.descripcion}</p>
      </div>
    </section>
  );
}
