import { useSyncExternalStore } from 'react';

// Rutas mínimas con la API de historial: bastan para la página principal y las demos.
const EVENTO = 'cambio-de-ruta';

function suscribir(avisar) {
  window.addEventListener('popstate', avisar);
  window.addEventListener(EVENTO, avisar);
  return () => {
    window.removeEventListener('popstate', avisar);
    window.removeEventListener(EVENTO, avisar);
  };
}

// La dirección actual, sin la barra final.
const leer = () => window.location.pathname.replace(/\/+$/, '') || '/';

export const useRuta = () => useSyncExternalStore(suscribir, leer);

export function irARuta(destino) {
  window.history.pushState(null, '', destino);
  window.dispatchEvent(new Event(EVENTO));
  window.scrollTo({ top: 0, behavior: 'instant' });
}
