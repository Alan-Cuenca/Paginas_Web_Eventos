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
      className={`${ancho} fixed inset-x-0 top-auto bottom-0 m-0 max-h-[90dvh] w-full max-w-full overflow-y-auto overscroll-contain rounded-t-2xl bg-fondo text-tinta backdrop:bg-tinta/70 md:inset-0 md:m-auto md:h-fit md:rounded-2xl`}
    >
      {abierto && (
        <>
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-niebla bg-fondo px-4 py-2">
            <h2 id={idTitulo} className="min-w-0 font-display text-3xl leading-tight font-bold text-balance">
              {titulo}
            </h2>
            <button
              type="button"
              onClick={() => ref.current.close()}
              aria-label="Cerrar"
              className="size-11 shrink-0 cursor-pointer rounded-xl text-xl hover:bg-niebla active:bg-niebla"
            >
              <span aria-hidden="true">✕</span>
            </button>
          </div>
          <div className="p-4">{children}</div>
        </>
      )}
    </dialog>
  );
}
