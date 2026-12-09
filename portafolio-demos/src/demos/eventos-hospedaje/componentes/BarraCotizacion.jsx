import { claseAccion } from '../../../plantilla/utils/clases';
import { fechaMinima } from '../../../plantilla/utils/fechas';
import { camposCotizacion } from '../datos';

const campo = (id) => camposCotizacion.find((c) => c.id === id);
const estiloCampo = 'min-h-12 w-full rounded-control border border-borde bg-campo px-3 text-base text-tinta';

// Los tres datos que más importan, sobre la portada. Comparte el estado con la cotización de abajo.
export default function BarraCotizacion({ formulario, boton }) {
  const { valores, cambiar } = formulario;
  const comunes = (id) => ({ id: `barra-${id}`, value: valores[id], onChange: (e) => cambiar(id, e.target.value) });
  const etiqueta = (id) => (
    <label htmlFor={`barra-${id}`} className="mb-1 block text-sm font-semibold">
      {campo(id).etiqueta}
    </label>
  );

  return (
    <div className="mt-2 grid grid-cols-2 gap-3 rounded-tarjeta bg-fondo p-4 text-tinta [--foco:var(--color-tinta)] lg:grid-cols-[1.4fr_1fr_0.7fr_auto] lg:items-end">
      <div className="col-span-2 lg:col-span-1">
        {etiqueta('tipo')}
        <select {...comunes('tipo')} className={estiloCampo}>
          <option value="">Elige una opción</option>
          {campo('tipo').opciones.map((o) => (
            <option key={o.id} value={o.id}>
              {o.nombre}
            </option>
          ))}
        </select>
      </div>
      <div className="min-w-0">
        {etiqueta('fecha')}
        <input
          {...comunes('fecha')}
          type="date"
          min={fechaMinima(campo('fecha').anticipacion)}
          className={`${estiloCampo} focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-tinta`}
        />
      </div>
      <div className="min-w-0">
        {etiqueta('personas')}
        <input {...comunes('personas')} type="number" inputMode="numeric" autoComplete="off" min="1" max={campo('personas').max} className={estiloCampo} />
      </div>
      <a href="#cotizar" className={`${claseAccion('principal')} col-span-2 lg:col-span-1`}>
        {boton}
      </a>
    </div>
  );
}
