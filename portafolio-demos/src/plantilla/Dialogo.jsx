import { useEffect, useId, useRef } from 'react';

// Ventana basada en <dialog>: atrapa el foco, se cierra con Escape y devuelve el foco al cerrar.
// En celular sube desde abajo; en escritorio aparece al centro.
export default function Dialogo({ abierto, titulo, onCerrar, ancho = 'md:max-w-lg', children }) {
  const ref = useRef(null);
  const idTitulo = useId();

  useEffect(() => {
    const dialogo = ref.current;
    if (abierto && !dialogo.open) dialogo.showModal();
    if (!abierto && dialogo.open) dialogo.close();
  }, [abierto]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={idTitulo}
      onClose={onCerrar}
      // Un toque en el fondo oscuro también cierra.
      onClick={(e) => e.target === ref.current && ref.current.close()}
      className={`${ancho} fixed inset-x-0 top-auto bottom-0 m-0 max-h-[90dvh] w-full max-w-full overflow-y-auto overscroll-contain rounded-t-tarjeta bg-fondo text-tinta backdrop:bg-black/70 md:inset-0 md:m-auto md:h-fit md:rounded-tarjeta`}
    >
      {abierto && (
        <>
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-superficie bg-fondo px-4 py-2">
            <h2 id={idTitulo} className="min-w-0 font-display text-2xl leading-tight font-titulo text-balance md:text-3xl">
              {titulo}
            </h2>
            <button
              type="button"
              onClick={() => ref.current.close()}
              aria-label="Cerrar"
              className="size-11 shrink-0 cursor-pointer rounded-control text-xl hover:bg-superficie active:bg-superficie"
            >
              <span aria-hidden="true">✕</span>
            </button>
          </div>
          <div className="p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">{children}</div>
        </>
      )}
    </dialog>
  );
}
