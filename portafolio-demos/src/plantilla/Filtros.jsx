import Opcion from './Opcion';
import { opcionesDe } from './utils/useFiltros';

const estiloCampo = 'min-h-11 w-full rounded-control border border-borde bg-campo px-3 text-base text-tinta';

// Controles de los filtros definidos por datos.
// "estilo": 'panel' (caja con fondo), 'centrado' o 'simple'.
export default function Filtros({ filtros, estilo = 'simple', prefijo = 'filtro' }) {
  const { definiciones, valores, cambiar } = filtros;
  const centrado = estilo === 'centrado';
  const busquedas = definiciones.filter((d) => d.tipo === 'busqueda');
  const chips = definiciones.filter((d) => d.tipo === 'chips');
  const listas = definiciones.filter((d) => d.tipo === 'lista');
  const caja = estilo === 'panel' ? 'rounded-tarjeta bg-superficie p-4' : '';

  return (
    <div className={`flex flex-col gap-4 ${centrado ? 'items-center' : ''} ${caja}`}>
      {busquedas.map((d) => (
        <div key={d.id} className="w-full">
          <label htmlFor={`${prefijo}-${d.id}`} className="mb-2 block font-semibold">
            {d.etiqueta}
          </label>
          <input
            id={`${prefijo}-${d.id}`}
            name={d.id}
            type="search"
            autoComplete="off"
            enterKeyHint="search"
            maxLength={60}
            value={valores[d.id]}
            onChange={(e) => cambiar(d.id, e.target.value)}
            placeholder={d.ejemplo}
            className={`${estiloCampo} scroll-mt-48 md:scroll-mt-32`}
          />
        </div>
      ))}

      <div className={`flex flex-col gap-4 ${centrado ? 'items-center' : 'md:flex-row md:items-end md:justify-between'}`}>
        {chips.map((d) => (
          <fieldset key={d.id}>
            <legend className={centrado ? 'sr-only' : 'mb-2 font-semibold'}>{d.etiqueta}</legend>
            <div className={`flex flex-wrap gap-2 ${centrado ? 'justify-center' : ''}`}>
              {opcionesDe(d, valores).map((o) => (
                <Opcion
                  key={o.id}
                  name={`${prefijo}-${d.id}`}
                  value={o.id}
                  checked={valores[d.id] === String(o.id)}
                  onChange={() => cambiar(d.id, String(o.id))}
                >
                  {o.nombre}
                </Opcion>
              ))}
            </div>
          </fieldset>
        ))}

        {listas.length > 0 && (
          <div className={`grid gap-2 ${listas.length > 1 ? 'grid-cols-2 md:w-96' : 'w-full max-w-60'}`}>
            {listas.map((d) => (
              <div key={d.id}>
                <label htmlFor={`${prefijo}-${d.id}`} className="mb-2 block font-semibold">
                  {d.etiqueta}
                </label>
                <select
                  id={`${prefijo}-${d.id}`}
                  name={d.id}
                  value={valores[d.id]}
                  onChange={(e) => cambiar(d.id, e.target.value)}
                  className={estiloCampo}
                >
                  {opcionesDe(d, valores).map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.nombre}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
