import Opcion from '../../../plantilla/Opcion';
import { claseAccion } from '../../../plantilla/utils/clases';
import { categorias, deCategoria, tallasDe } from '../datos';
import ReglaTallas from './ReglaTallas';

function textoBoton(cantidad, talla) {
  const modelos = cantidad === 1 ? 'modelo' : 'modelos';
  return talla ? `Ver ${cantidad} ${modelos} en talla ${talla}` : `Ver ${cantidad} ${modelos}`;
}

export default function BuscadorTalla({ filtros, titulo, texto }) {
  const { categoria } = filtros.valores;
  const talla = Number(filtros.valores.talla) || null;

  return (
    <section id="tallas" aria-labelledby="titulo-tallas" className="py-8 md:py-12">
      <div className="caja">
        <h2 id="titulo-tallas" className="font-display text-5xl leading-none font-titulo text-balance md:text-6xl">
          {titulo}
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
                onChange={() => filtros.cambiar('categoria', c.id)}
              >
                {c.nombre}
              </Opcion>
            ))}
          </div>
        </fieldset>
      </div>

      <ReglaTallas tallas={tallasDe(deCategoria(categoria))} talla={talla} onChange={(t) => filtros.cambiar('talla', String(t))} />

      <div className="caja">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <a href="#catalogo" className={`${claseAccion('principal')} overflow-hidden text-lg tabular-nums`}>
            {/* La clave hace que el texto vuelva a entrar cuando cambia el conteo. */}
            <span key={textoBoton(filtros.visibles.length, talla)} className="rueda">
              {textoBoton(filtros.visibles.length, talla)}
            </span>
          </a>
          {talla && (
            <button
              type="button"
              onClick={() => filtros.cambiar('talla', '')}
              className="min-h-11 cursor-pointer rounded-control px-4 font-semibold underline hover:bg-superficie active:bg-superficie"
            >
              Ver todas las tallas
            </button>
          )}
        </div>
        <p className="mt-4 max-w-prose text-tinta-suave">{texto}</p>
      </div>
    </section>
  );
}
