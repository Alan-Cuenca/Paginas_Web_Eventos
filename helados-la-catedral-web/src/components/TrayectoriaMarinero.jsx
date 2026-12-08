import { ShoppingCart, CookingPot, Church, Sparkles, Users, ArrowDown, Route } from 'lucide-react';
import { TRAYECTORIA } from '../data/trayectoria';

const ICONOS = {
  coche: ShoppingCart,
  paila: CookingPot,
  esquina: Church,
  nuevos: Sparkles,
  familia: Users,
};

// Clases completas para que Tailwind las detecte. Los colores salen de @theme.
const TONOS = {
  magenta: 'bg-catedral-magenta',
  morado: 'bg-catedral-morado',
  naranja: 'bg-catedral-naranja',
};

export default function TrayectoriaMarinero() {
  return (
    <section
      id="trayectoria"
      aria-labelledby="trayectoria-titulo"
      className="scroll-mt-24 py-24 sm:py-32 bg-catedral-bg"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="max-w-3xl mb-16">
          <p className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-gray-200/60 text-sm font-semibold text-catedral-morado mb-4 shadow-catedral">
            <Route className="w-3.5 h-3.5 text-catedral-magenta" aria-hidden="true" />
            La trayectoria de El Marinero
          </p>
          <h2
            id="trayectoria-titulo"
            className="font-serif text-3xl sm:text-5xl text-catedral-text tracking-tight leading-tight mb-5"
          >
            Paso a paso, la historia de Don Segundo Oña.
          </h2>
          <p className="max-w-prose text-base sm:text-lg text-gray-600 leading-relaxed">
            Desde 1988, Don Segundo y su familia llevan el helado de paila a las familias de Ambato.
          </p>
        </div>

        <div className="relative">
          {/* Riel: gris de base y un relleno morado que avanza al bajar (solo CSS). */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-5 md:left-1/2 w-0.5 -ml-px bg-gray-200 rounded-full"
          >
            <span className="trayectoria-relleno absolute inset-0 rounded-full bg-catedral-morado" />
          </div>

          <ol className="relative space-y-12 md:space-y-16">
            {TRAYECTORIA.map((hito, i) => {
              const Icono = ICONOS[hito.icono] ?? Sparkles;
              const tarjetaIzquierda = i % 2 === 0;
  
              return (
                <li
                  key={hito.id}
                  className="relative pl-16 md:pl-0 md:grid md:grid-cols-[1fr_3rem_1fr] md:gap-x-8 md:items-start"
                >
                  {/* Bola del riel */}
                  <span
                    aria-hidden="true"
                    className={`trayectoria-bola absolute left-0 top-0 md:static md:col-start-2 md:row-start-1 md:mx-auto flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full text-white ring-8 ring-catedral-bg ${TONOS[hito.tono] ?? TONOS.morado}`}
                  >
                    <Icono className="w-5 h-5" />
                  </span>
  
                  {/* Año o momento, al otro lado del riel en escritorio */}
                  <div
                    className={`md:row-start-1 md:pt-1 mb-3 md:mb-0 ${
                      tarjetaIzquierda ? 'md:col-start-3 md:text-left' : 'md:col-start-1 md:text-right'
                    }`}
                  >
                    {hito.anio ? (
                      <time
                        dateTime={String(hito.anio)}
                        className="font-serif text-3xl md:text-6xl leading-none text-catedral-morado tracking-tight"
                      >
                        {hito.anio}
                      </time>
                    ) : (
                      <span className="font-serif italic text-3xl md:text-5xl leading-none text-catedral-morado tracking-tight">
                        {hito.etiqueta}
                      </span>
                    )}
  
                    {import.meta.env.DEV && hito.pendiente && (
                      <p className={`mt-3 w-fit max-w-xs ${tarjetaIzquierda ? '' : 'md:ml-auto'} rounded-2xl border border-dashed border-catedral-naranja px-3 py-2 text-left text-sm text-gray-700 bg-white`}>
                        Pendiente: {hito.pendiente}
                      </p>
                    )}
                  </div>
  
                  {/* Tarjeta del hito */}
                  <article
                    className={`md:row-start-1 rounded-3xl bg-white border border-gray-100 shadow-catedral p-6 sm:p-8 ${
                      tarjetaIzquierda ? 'md:col-start-1' : 'md:col-start-3'
                    }`}
                  >
                    {hito.anio && (
                      <p className="text-sm font-semibold text-catedral-morado mb-2">{hito.etiqueta}</p>
                    )}
                    <h3 className="font-serif text-2xl text-catedral-text leading-snug mb-2">
                      {hito.titulo}
                    </h3>
                    <p className="text-base text-gray-600 leading-relaxed">{hito.texto}</p>
  
                    {hito.enlace && (
                      <a
                        href={hito.enlace.href}
                        className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full px-4 -mx-4 text-base font-semibold text-catedral-morado underline decoration-catedral-morado/30 underline-offset-4 transition-[text-decoration-color,background-color] duration-300 hover:decoration-catedral-morado hover:bg-catedral-morado/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-catedral-morado"
                      >
                        {hito.enlace.texto}
                        <ArrowDown className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
