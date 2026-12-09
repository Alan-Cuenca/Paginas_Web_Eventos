import Seccion from './Seccion';
import { ahoraEnEcuador, DIAS, estadoAhora, ORDEN, textoFranjas } from './utils/horarios';

// Etiqueta "Abierto ahora" calculada con la hora de Ecuador.
export function EstadoHorario({ semana, className = '' }) {
  const estado = estadoAhora(semana);
  return (
    <p className={`inline-flex items-center gap-2 rounded-full bg-campo px-4 py-2 text-sm font-semibold text-tinta ${className}`}>
      <span aria-hidden="true" className={`size-2.5 rounded-full ${estado.abierto ? 'bg-whatsapp' : 'bg-error'}`} />
      {estado.texto}
    </p>
  );
}

export function TablaHorarios({ semana }) {
  const hoy = ahoraEnEcuador().dia;
  return (
    <table className="w-full max-w-md text-left tabular-nums">
      <caption className="sr-only">Horario de atención por día</caption>
      <tbody>
        {ORDEN.map((dia) => (
          <tr key={dia} className={dia === hoy ? 'bg-acento font-bold text-sobre-acento' : ''}>
            <th scope="row" className="py-2 pr-3 pl-2 font-semibold">
              {DIAS[dia]}
              {dia === hoy && <span className="sr-only"> (hoy)</span>}
            </th>
            <td className="py-2 pr-2 text-right">{textoFranjas(semana[dia])}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function Horarios({ id = 'horarios', titulo = 'Horarios', intro, tono, centrado, semana, nota, children }) {
  return (
    <Seccion id={id} titulo={titulo} intro={intro} tono={tono} centrado={centrado}>
      <div className={`grid gap-6 ${children ? 'md:grid-cols-2 md:items-start' : 'justify-items-center'}`}>
        <div className="w-full max-w-md space-y-4">
          <EstadoHorario semana={semana} />
          <TablaHorarios semana={semana} />
          {nota && <p className="text-sm">{nota}</p>}
        </div>
        {children}
      </div>
    </Seccion>
  );
}
