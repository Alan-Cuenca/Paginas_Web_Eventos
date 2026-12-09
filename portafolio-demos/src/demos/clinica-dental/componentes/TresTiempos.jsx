import { useId, useState } from 'react';

const TIEMPOS = [
  ['cuento', 'Te lo contamos'],
  ['muestro', 'Te lo mostramos'],
  ['hago', 'Lo hacemos juntos'],
];

// "Cómo es": cada servicio se explica en tres tiempos, como se hace con los niños:
// primero se cuenta, luego se muestra y al final se hace. Los tres se encienden en orden
// al abrir (ver tema.css). Sin movimiento, aparecen de una vez.
export default function TresTiempos({ servicio, textos, onAgendar }) {
  const [abierto, setAbierto] = useState(false);
  const id = useId();

  return (
    <div>
      <button
        type="button"
        aria-expanded={abierto}
        aria-controls={id}
        aria-label={`${textos.como}: ${servicio.nombre}`}
        onClick={() => setAbierto(!abierto)}
        className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-control px-2 font-bold text-accion hover:bg-superficie active:bg-superficie"
      >
        {textos.como}
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="flecha-tiempos size-5" data-abierto={abierto}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      <ol id={id} hidden={!abierto} className="tiempos mt-2 mb-4 grid gap-4">
        {TIEMPOS.map(([clave, titulo], i) => (
          <li key={clave} className="tiempo" style={{ '--i': i }}>
            <span aria-hidden="true" className="tramo" />
            <h4 className="mt-2 font-display font-titulo">{titulo}</h4>
            <p className="text-tinta-suave">{servicio.tiempos[clave]}</p>
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={onAgendar}
        aria-label={`${textos.boton}: ${servicio.nombre}`}
        className="min-h-11 w-full cursor-pointer rounded-control border-2 border-accion font-bold text-accion hover:bg-superficie active:bg-superficie"
      >
        {textos.boton}
      </button>
    </div>
  );
}
