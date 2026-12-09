import { useState } from 'react';
import { enlaceWhatsApp, numeroWhatsApp } from './utils/whatsapp';

const estilo =
  'flex min-h-12 items-center justify-center gap-2 rounded-control bg-whatsapp px-6 py-2 text-center font-bold text-white hover:bg-whatsapp-oscuro active:bg-whatsapp-oscuro';

// Botón que abre WhatsApp con el mensaje ya escrito.
// "falta" es lo que la persona todavía debe elegir: al tocar el botón se le explica.
// Sin número configurado, muestra un aviso en su lugar.
export default function BotonWhatsApp({ mensaje, falta, children, className = '', etiqueta }) {
  const [avisar, setAvisar] = useState(false);

  if (!numeroWhatsApp) {
    return (
      <p className={`rounded-tarjeta bg-superficie p-3 text-center text-sm text-tinta-suave ${className}`}>
        WhatsApp aún no está configurado.
      </p>
    );
  }

  if (falta) {
    return (
      <div className={className}>
        <button type="button" onClick={() => setAvisar(true)} className={`${estilo} w-full cursor-pointer`}>
          {children}
        </button>
        <p role="alert" className="mt-2 rounded-control bg-campo px-3 py-2 font-semibold text-error empty:hidden">
          {avisar ? falta : ''}
        </p>
      </div>
    );
  }

  return (
    <a
      href={enlaceWhatsApp(mensaje)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={etiqueta}
      className={`${estilo} ${className}`}
    >
      {children}
    </a>
  );
}
