import Icono from '../../../plantilla/Icono';
import Seccion from '../../../plantilla/Seccion';
import { claseAccion } from '../../../plantilla/utils/clases';

// El único ícono que no está en la plantilla: una marca de "listo".
const decidir = (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6">
    <path d="M5 4h14v16H5Z M8.5 12.5l2.5 2.5 4.5-5" />
  </svg>
);

// Recorrido de la primera cita: una lista ordenada con un trazo que une los pasos.
// El trazo se dibuja al bajar por la página (ver tema.css); sin movimiento, queda completo.
export default function PrimeraVisita({ titulo, intro, pasos, invitacion, onAgendar }) {
  return (
    <Seccion id="primera-visita" titulo={titulo} intro={intro} tono="superficie">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-16">
        <ol className="recorrido-cita max-w-2xl">
          {pasos.map((p, i) => (
            <li key={p.titulo} className={`paso-cita ${i === pasos.length - 1 ? 'paso-cita-final' : ''}`}>
              <span aria-hidden="true" className="marca-paso font-display font-titulo">
                {i + 1}
              </span>
              <div className="min-w-0">
                <h3 className="flex items-center gap-2 font-display text-xl leading-snug font-titulo">
                  <span className="text-accion">{p.icono === 'decidir' ? decidir : <Icono nombre={p.icono} />}</span>
                  {p.titulo}
                </h3>
                <p className="mt-1 max-w-prose">{p.texto}</p>
              </div>
            </li>
          ))}
        </ol>
        <aside aria-labelledby="titulo-invitacion" className="rounded-tarjeta bg-campo p-6 shadow-sm lg:sticky lg:top-[calc(var(--alto-encabezado)+1.5rem)]">
          <h3 id="titulo-invitacion" className="font-display text-xl leading-snug font-titulo">
            {invitacion.titulo}
          </h3>
          <p className="mt-2 text-tinta-suave">{invitacion.texto}</p>
          <button type="button" onClick={onAgendar} className={`${claseAccion()} mt-5 w-full cursor-pointer`}>
            {invitacion.boton}
          </button>
        </aside>
      </div>
    </Seccion>
  );
}
