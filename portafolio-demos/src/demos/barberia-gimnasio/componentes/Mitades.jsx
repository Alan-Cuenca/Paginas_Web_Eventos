import { areas } from '../datos';

// Cada dibujo tiene piezas con clase para el gesto de su oficio (ver tema.css): la tijera
// se cierra dos veces y la pesa sube y baja. Sin movimiento, quedan quietos.
const dibujos = {
  barberia: (
    <>
      <g className="tijera-a">
        <circle cx="30" cy="82" r="14" />
        <path d="M40 72 92 14" />
      </g>
      <g className="tijera-b">
        <circle cx="90" cy="82" r="14" />
        <path d="M80 72 28 14" />
      </g>
      <path d="M60 50h0" />
    </>
  ),
  gimnasio: (
    <g className="pesa">
      <path d="M14 36v40M30 24v64M30 56h60M90 24v64M106 36v40" />
    </g>
  ),
};

// La portada: dos mitades que cambian toda la página. Son radios nativos.
export default function Mitades({ titulo, elige, area, onElegir }) {
  return (
    <section id="inicio" aria-labelledby="titulo-inicio" className="bg-pie text-white [--foco:white]">
      <div className="caja pt-8 pb-6 md:pt-14">
        <h1 id="titulo-inicio" className="titulo-portada max-w-3xl">
          {titulo}
        </h1>
      </div>
      <fieldset className="min-w-0">
        <legend className="sr-only">{elige}</legend>
        <div className="grid grid-cols-2">
          {areas.map((a) => (
            <label key={a.id} className="cursor-pointer">
              <input type="radio" name="area" value={a.id} checked={area === a.id} onChange={() => onElegir(a.id)} className="peer mitad-radio sr-only" />
              <span className="flex h-full flex-col items-center gap-2 border-t-4 border-acento px-3 py-6 text-center peer-checked:bg-acento peer-checked:text-sobre-acento peer-focus-visible:outline-3 peer-focus-visible:-outline-offset-8 peer-focus-visible:outline-current peer-active:brightness-90 md:py-12">
                <svg viewBox="0 0 120 112" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" className="h-20 md:h-32">
                  {dibujos[a.id]}
                </svg>
                <span className="font-display text-2xl font-titulo uppercase md:text-5xl">{a.nombre}</span>
                <span className="text-sm font-semibold md:text-base">{a.resumen}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
    </section>
  );
}
