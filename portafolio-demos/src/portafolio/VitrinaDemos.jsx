import { useEffect, useRef, useState } from 'react';
import LaminaDemo from './LaminaDemo';
import './vitrina.css';

const dos = (n) => String(n).padStart(2, '0');

// Las demos como láminas que se apilan al bajar, con un índice numerado para saltar.
// Ideas de "Scroll Stacking Cards" (aakashmehra) y "Works Wheel" (crafterui) en 21st.dev,
// reescritas sin librerías: el apilado y la escala son CSS (ver vitrina.css).
export default function VitrinaDemos({ demos, grupos, textos }) {
  const lista = useRef(null);
  const [actual, setActual] = useState(0);

  // Qué lámina está a la vista, para marcarla en el índice.
  useEffect(() => {
    let pendiente = 0;
    const medir = () => {
      pendiente = 0;
      const laminas = [...(lista.current?.children ?? [])];
      const linea = window.innerHeight * 0.45;
      let i = 0;
      laminas.forEach((l, n) => {
        if (l.getBoundingClientRect().top <= linea) i = n;
      });
      setActual(i);
    };
    const alBajar = () => {
      if (!pendiente) pendiente = requestAnimationFrame(medir);
    };
    medir();
    window.addEventListener('scroll', alBajar, { passive: true });
    window.addEventListener('resize', alBajar);
    return () => {
      cancelAnimationFrame(pendiente);
      window.removeEventListener('scroll', alBajar);
      window.removeEventListener('resize', alBajar);
    };
  }, []);

  // Dónde hay que estar para ver la lámina n entera, recién pegada arriba. Una lámina pegada
  // ya "está a la vista" para el navegador aunque otra la tape, así que se calcula a mano.
  function posicion(n) {
    const ol = lista.current;
    const lamina = ol.children[n];
    const hueco = parseFloat(getComputedStyle(ol).rowGap) || 0;
    const antes = [...ol.children].slice(0, n).reduce((suma, l) => suma + l.offsetHeight + hueco, 0);
    const arriba = parseFloat(getComputedStyle(lamina).top);
    const margen = Number.isNaN(arriba) ? parseFloat(getComputedStyle(lamina).scrollMarginTop) || 0 : arriba;
    return ol.getBoundingClientRect().top + window.scrollY + antes - margen;
  }

  function irA(evento, n) {
    const destino = lista.current?.children[n];
    if (!destino) return;
    evento.preventDefault();
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: posicion(n), behavior: quieto ? 'auto' : 'smooth' });
    destino.querySelector('h3')?.focus({ preventScroll: true });
    setActual(n);
  }

  // Si el foco entra (con Tab) a una lámina tapada por la siguiente, se baja hasta verla entera.
  function alEnfocar(n) {
    const lamina = lista.current?.children[n];
    const siguiente = lista.current?.children[n + 1];
    if (!siguiente || siguiente.getBoundingClientRect().top >= lamina.getBoundingClientRect().bottom - 1) return;
    window.scrollTo({ top: posicion(n), behavior: 'auto' });
  }

  const enlace = (d, n, contenido, clase) => (
    <a
      href={`#demo-${d.slug}`}
      onClick={(e) => irA(e, n)}
      aria-current={n === actual ? 'true' : undefined}
      aria-label={contenido ? undefined : `${dos(n + 1)} ${d.marca}, ${d.rubro.toLowerCase()}`}
      className={clase}
    >
      {contenido ?? dos(n + 1)}
    </a>
  );

  return (
    <div className="vitrina lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:items-start lg:gap-12">
      {/* Celular: fila de números pegada bajo el encabezado. */}
      <nav aria-label={textos.indice} className="indice-movil sticky top-(--alto-encabezado) z-10 -mx-4 bg-superficie px-4 py-2 sm:-mx-6 sm:px-6 lg:hidden">
        <ol className="flex justify-between gap-1">
          {demos.map((d, n) => (
            <li key={d.slug}>
              {enlace(
                d,
                n,
                null,
                'flex size-11 items-center justify-center rounded-control border border-borde bg-campo font-bold tabular-nums aria-[current=true]:border-tinta aria-[current=true]:bg-tinta aria-[current=true]:text-campo',
              )}
            </li>
          ))}
        </ol>
      </nav>

      {/* Escritorio: índice agrupado por rubro, fijo al lado. */}
      <nav aria-label={textos.indice} className="sticky top-[calc(var(--alto-encabezado)+1.5rem)] hidden lg:block">
        {grupos.map((g) => (
          <div key={g.id} className="mb-4">
            <p className="text-sm font-semibold text-tinta-suave">{g.nombre}</p>
            <ol>
              {demos.map((d, n) =>
                d.grupo === g.id ? (
                  <li key={d.slug}>
                    {enlace(
                      d,
                      n,
                      <>
                        <span className="w-7 tabular-nums text-tinta-suave">{dos(n + 1)}</span>
                        <span translate="no">{d.marca}</span>
                      </>,
                      'indice-enlace flex min-h-11 items-center rounded-control px-2 font-semibold hover:bg-campo aria-[current=true]:bg-tinta aria-[current=true]:text-campo aria-[current=true]:*:text-campo',
                    )}
                  </li>
                ) : null,
              )}
            </ol>
          </div>
        ))}
      </nav>

      <ol ref={lista} className="laminas mt-4 grid gap-6 lg:mt-0" style={{ '--total': demos.length }}>
        {demos.map((d, n) => (
          <li key={d.slug} id={`demo-${d.slug}`} className="lamina" style={{ '--n': n + 1 }} onFocus={() => alEnfocar(n)}>
            <LaminaDemo demo={d} numero={dos(n + 1)} textos={textos} />
          </li>
        ))}
      </ol>
    </div>
  );
}
