import Filtros from '../../../plantilla/Filtros';
import Tarjeta from '../../../plantilla/Tarjeta';
import { useFiltros } from '../../../plantilla/utils/useFiltros';
import { filtros as definiciones, momentos, platos } from '../datos';

// La carta como una hoja impresa: nombres, puntos guía y precios. Texto real, no un PDF.
export default function Carta({ titulo, intro, vegetariano }) {
  const filtros = useFiltros(definiciones, platos);
  const visibles = momentos
    .map((m) => ({ ...m, platos: filtros.visibles.filter((p) => p.momento === m.id) }))
    .filter((m) => m.platos.length > 0);

  return (
    <section id="carta" aria-labelledby="titulo-carta" className="py-12 md:py-20">
      <div className="mx-auto w-full max-w-4xl px-3 sm:px-6">
        <div className="hoja-carta overflow-x-clip rounded-tarjeta bg-campo px-4 py-8 md:px-12 md:py-12">
          <div className="text-center">
            <h2 id="titulo-carta" className="titulo-seccion">
              {titulo}
            </h2>
            <p className="mt-2 text-tinta-suave">{intro}</p>
          </div>

          <div className="mt-6">
            <Filtros filtros={filtros} estilo="centrado" prefijo="carta" />
          </div>

          <div aria-live="polite" className={`mt-8 grid grid-cols-1 gap-10 ${visibles.length > 1 ? 'md:grid-cols-2' : ''}`}>
            {visibles.map((m) => (
              <div key={m.id} className="bandeja-carta">
                <h3 className="font-display text-2xl font-titulo text-accion">{m.nombre}</h3>
                <p className="text-sm text-tinta-suave">{m.cuando}</p>
                <ul className="mt-4 space-y-4">
                  {m.platos.map((p) => (
                    <li key={p.id} className="flex">
                      <Tarjeta variante="linea" item={p} etiqueta={p.vegetariano && vegetariano} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
