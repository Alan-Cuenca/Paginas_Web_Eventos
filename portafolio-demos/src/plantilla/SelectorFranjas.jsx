import { useState } from 'react';
import Opcion from './Opcion';
import { fechaLarga } from './utils/fechas';
import { DIAS } from './utils/horarios';
import { diasEntre, horasDelDia, momentoEnEcuador, parteDeHora, separar, sumarDias } from './utils/franjas';

const rango = new Intl.DateTimeFormat('es-EC', { day: 'numeric', month: 'long' });
const PARTES = ['Mañana', 'Tarde', 'Noche'];
const foco = 'outline-(--foco,var(--color-tinta))';

function Flecha({ atras }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-5">
      <path d={atras ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  );
}

// Elige día y hora juntos: una semana a la vez y, debajo, las horas libres de ese día.
// Las horas salen de campo.semana (ver utils/franjas.js). Ideas tomadas de "Time Slot Picker"
// (klyv-ui) y "Slot Week Picker" (vovalopuh13) en 21st.dev, reescritas con la plantilla.
export default function SelectorFranjas({ campo, valor, cambiar, nombre }) {
  const ahora = momentoEnEcuador();
  const { fecha, hora } = separar(valor);
  const semanas = campo.semanas ?? 3;
  const [pagina, setPagina] = useState(() =>
    fecha ? Math.min(Math.max(Math.floor(diasEntre(ahora.fecha, fecha) / 7), 0), semanas - 1) : 0,
  );

  const inicio = sumarDias(ahora.fecha, pagina * 7);
  const dias = Array.from({ length: 7 }, (_, i) => {
    const dia = sumarDias(inicio, i);
    return { fecha: dia, libres: horasDelDia(campo, dia, ahora).length };
  });
  const horas = horasDelDia(campo, fecha, ahora);
  const elegido = hora && horas.includes(hora);

  // Al cambiar de día se conserva la hora si ese día también la tiene.
  const elegirDia = (dia) => cambiar(hora && horasDelDia(campo, dia, ahora).includes(hora) ? `${dia}T${hora}` : dia);
  const flecha = `grid size-11 shrink-0 place-items-center rounded-control border border-borde bg-campo text-tinta enabled:active:ring-2 enabled:active:ring-tinta disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-3 focus-visible:outline-offset-2 ${foco}`;

  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 font-semibold">
        {campo.etiqueta}
        {!campo.requerido && <span className="font-normal"> (opcional)</span>}
      </legend>

      <div className="flex items-center justify-between gap-2">
        <button type="button" className={flecha} disabled={pagina === 0} onClick={() => setPagina(pagina - 1)} aria-label="Semana anterior">
          <Flecha atras />
        </button>
        <p aria-live="polite" className="text-center font-semibold first-letter:uppercase">
          {rango.formatRange(new Date(`${inicio}T12:00`), new Date(`${sumarDias(inicio, 6)}T12:00`))}
        </p>
        <button type="button" className={flecha} disabled={pagina === semanas - 1} onClick={() => setPagina(pagina + 1)} aria-label="Semana siguiente">
          <Flecha />
        </button>
      </div>

      {/* Días: radios nativos, uno pegado al otro como una tira de calendario. */}
      <div className="mt-2 grid grid-cols-7 rounded-control border border-borde">
        {dias.map(({ fecha: dia, libres }, i) => {
          const numero = Number(dia.slice(8));
          const cerrado = !campo.semana[new Date(`${dia}T12:00`).getDay()]?.length;
          const estado = cerrado ? 'cerrado' : libres ? `${libres} horas libres` : 'sin horas libres';
          return (
            <label key={dia} className={`relative has-focus-visible:z-10 ${libres ? 'cursor-pointer' : 'cursor-not-allowed'} ${i ? 'border-l border-borde' : ''}`}>
              <input
                type="radio"
                name={`${nombre}-dia`}
                value={dia}
                checked={dia === fecha}
                disabled={!libres}
                onChange={() => elegirDia(dia)}
                aria-label={`${fechaLarga(dia)}, ${estado}`}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className={`flex min-h-16 flex-col items-center justify-center gap-0.5 bg-campo text-tinta peer-checked:bg-accion peer-checked:text-sobre-accion peer-disabled:bg-superficie peer-disabled:text-tinta-suave peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 ${foco} peer-active:ring-2 peer-active:ring-tinta ${i === 0 ? 'rounded-l-control' : ''} ${i === 6 ? 'rounded-r-control' : ''}`}
              >
                <span className="text-sm">{dia === ahora.fecha ? 'hoy' : DIAS[new Date(`${dia}T12:00`).getDay()].slice(0, 3).toLowerCase()}</span>
                <span className={`text-base font-bold tabular-nums ${libres ? '' : 'line-through'}`}>{numero}</span>
                <span className={`size-1.5 rounded-full ${libres ? 'bg-current' : ''}`} />
              </span>
            </label>
          );
        })}
      </div>

      <div className="@container mt-4">
        {!fecha && <p className="text-tinta-suave">Elige un día para ver las horas.</p>}
        {fecha && !horas.length && <p className="font-semibold text-error">Ese día ya no tiene horas libres. Elige otro.</p>}
        {horas.length > 0 && (
          // La clase "franjas-horas" deja que cada tema anime la llegada de las horas.
          <div key={fecha} className="franjas-horas space-y-3">
            <p className="font-semibold first-letter:uppercase">{fechaLarga(fecha)}</p>
            {PARTES.map((parte, i) => {
              const lista = horas.filter((h) => parteDeHora(campo, fecha, h) === parte);
              if (!lista.length) return null;
              return (
                <div key={parte} role="group" aria-labelledby={`${nombre}-parte-${i}`}>
                  <p id={`${nombre}-parte-${i}`} className="mb-1 text-sm text-tinta-suave">
                    {parte}
                  </p>
                  <div className="grid grid-cols-4 gap-2 @md:grid-cols-6">
                    {lista.map((h) => (
                      <Opcion key={h} name={`${nombre}-hora`} value={h} checked={h === hora} onChange={() => cambiar(`${fecha}T${h}`)}>
                        <span className="tabular-nums">{h}</span>
                      </Opcion>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <p aria-live="polite" className={`mt-4 rounded-control bg-superficie px-3 py-2 ${elegido ? 'font-semibold' : 'text-tinta-suave'}`}>
        {elegido ? `${campo.elegido ?? 'Elegiste'}: ${fechaLarga(fecha)}, a las ${hora}` : 'Aún no eliges hora.'}
      </p>
      {campo.ayuda && <p className="mt-1 text-sm text-tinta-suave">{campo.ayuda}</p>}
    </fieldset>
  );
}
