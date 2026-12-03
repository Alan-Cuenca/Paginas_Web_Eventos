import { useState } from 'react';
import Opcion from '../../../plantilla/Opcion';
import Seccion from '../../../plantilla/Seccion';
import { ahoraEnEcuador, DIAS, ORDEN } from '../../../plantilla/utils/horarios';
import { clases } from '../datos';

// Cartelera por día: abre en el de hoy.
export default function Clases({ titulo, intro, vacio }) {
  const hoy = ahoraEnEcuador().dia;
  const [dia, setDia] = useState(hoy);

  return (
    <Seccion id="clases" titulo={titulo} intro={intro} tono="oscuro">
      <fieldset className="min-w-0">
        <legend className="sr-only">Día</legend>
        <div className="flex flex-wrap gap-2">
          {ORDEN.map((d) => (
            <Opcion key={d} name="dia-clase" value={d} checked={dia === d} onChange={() => setDia(d)}>
              {DIAS[d].slice(0, 3)}
              <span className="sr-only">{DIAS[d].slice(3)}</span>
              {d === hoy && <span className="font-normal">(hoy)</span>}
            </Opcion>
          ))}
        </div>
      </fieldset>
      <div aria-live="polite" className="mt-6">
        {clases[dia].length === 0 ? (
          <p>{vacio}</p>
        ) : (
          <ul className="divide-y divide-white/25 border-y border-white/25">
            {clases[dia].map((c) => (
              <li key={c.hora} className="flex items-center gap-4 py-4">
                <span className="font-display text-3xl font-titulo text-acento tabular-nums">{c.hora}</span>
                <span className="min-w-0">
                  <span className="block font-display text-xl font-titulo uppercase">{c.nombre}</span>
                  <span className="block text-sm text-white/85">
                    {c.guia}. {c.nivel}.
                  </span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Seccion>
  );
}
