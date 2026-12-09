import { useEffect, useRef } from 'react';
import { conMovimiento } from '../utils/movimiento';
import { Huella } from './Huellas';

// Regla de tallas: sus números son las tallas reales del catálogo.
// Usa radios nativos, así funciona con el dedo, el teclado y el lector de pantalla.
export default function ReglaTallas({ tallas, talla, onChange }) {
  const pista = useRef(null);
  const lista = tallas.join();

  // Deja a la vista la talla elegida moviendo solo la regla, nunca la página.
  useEffect(() => {
    const caja = pista.current;
    const elegida = caja.querySelector('input:checked')?.parentElement;
    const mover = (left) => caja.scrollTo({ left, behavior: conMovimiento() ? 'smooth' : 'auto' });
    if (!elegida) {
      mover(0);
      return;
    }
    const inicio = elegida.offsetLeft;
    const fin = inicio + elegida.offsetWidth;
    if (inicio < caja.scrollLeft || fin > caja.scrollLeft + caja.clientWidth) {
      mover(inicio - (caja.clientWidth - elegida.offsetWidth) / 2);
    }
  }, [talla, lista]);

  return (
    // min-w-0: sin esto, el fieldset crece con la regla y desborda la página en celular.
    <fieldset className="regla my-6 min-w-0 bg-acento">
      <legend className="sr-only">Tu talla</legend>
      <div ref={pista} className="relative mx-auto flex max-w-6xl snap-x scroll-px-4 overflow-x-auto px-4 sm:px-6">
        {tallas.map((t) => (
          <label key={t} className="relative min-w-14 flex-1 shrink-0 cursor-pointer snap-start sm:min-w-12">
            <input
              type="radio"
              name="regla-talla"
              value={t}
              checked={talla === t}
              onChange={() => onChange(t)}
              className="peer sr-only"
            />
            <span className="numero flex h-24 flex-col items-center justify-between rounded-control pt-3 font-display text-4xl leading-none font-semibold tabular-nums peer-checked:bg-tinta peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:-outline-offset-4 peer-focus-visible:outline-tinta peer-checked:peer-focus-visible:outline-acento peer-active:bg-white/60">
              {t}
            </span>
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-3 hidden justify-center text-acento peer-checked:flex">
              <Huella className="size-6 rotate-12" />
            </span>
            {/* Las marcas van aparte para que sigan visibles bajo la talla elegida. */}
            <span aria-hidden="true" className="marcas-regla pointer-events-none absolute inset-x-0 bottom-0 h-6 peer-checked:hidden" />
          </label>
        ))}
      </div>
    </fieldset>
  );
}
