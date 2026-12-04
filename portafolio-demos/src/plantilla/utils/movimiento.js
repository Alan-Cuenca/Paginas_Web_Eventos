import { flushSync } from 'react-dom';

// Movimiento compartido. Todo lo que se anima con JavaScript pregunta primero aquí.
export const conMovimiento = () => window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

// Reacomoda en lugar de saltar, si el navegador tiene View Transitions.
export function conTransicion(cambio) {
  if (!document.startViewTransition || !conMovimiento()) {
    cambio();
    return;
  }
  document.startViewTransition(() => flushSync(cambio));
}

// Los filtros del catálogo con transición. Escribir en el buscador no anima nada.
export const filtrosConTransicion = (filtros) => ({
  ...filtros,
  cambiar: (id, valor) => (id === 'q' ? filtros.cambiar(id, valor) : conTransicion(() => filtros.cambiar(id, valor))),
  limpiar: () => conTransicion(filtros.limpiar),
  aplicados: filtros.aplicados.map((f) => ({ ...f, quitar: () => conTransicion(f.quitar) })),
});

// Una copia de la imagen viaja desde la ventana abierta hasta la bolsa del encabezado.
// Cada demo define su "vuelo" y cómo reacciona la bolsa al recibirla.
export function volarALaBolsa({ imagen, vuelo, duracion, llegada, tiempoLlegada }) {
  if (!conMovimiento()) return;
  const ventana = document.querySelector('dialog[open]');
  const origen = ventana?.querySelector(imagen);
  const bolsa = document.querySelector('[data-bolsa]');
  if (!origen || !bolsa) return;

  let desde = origen.getBoundingClientRect();
  // Si la imagen quedó fuera de la vista, el viaje sale desde abajo.
  if (desde.bottom < 80 || desde.top > window.innerHeight - 80) {
    const alto = 96 * (desde.height / desde.width);
    desde = { left: window.innerWidth / 2 - 48, top: window.innerHeight - alto - 64, width: 96, height: alto };
  }
  const hasta = bolsa.getBoundingClientRect();
  const x = hasta.left + hasta.width / 2 - (desde.left + desde.width / 2);
  const y = hasta.top + hasta.height / 2 - (desde.top + desde.height / 2);

  const copia = origen.cloneNode(true);
  copia.setAttribute('aria-hidden', 'true');
  copia.removeAttribute('aria-label');
  if (copia.tagName === 'IMG') copia.alt = '';
  Object.assign(copia.style, {
    position: 'fixed',
    left: `${desde.left}px`,
    top: `${desde.top}px`,
    width: `${desde.width}px`,
    height: `${desde.height}px`,
    maxHeight: 'none',
    margin: '0',
    zIndex: '50',
    pointerEvents: 'none',
    animation: 'none',
  });
  // Dentro de la ventana, para que se vea por encima de ella.
  ventana.append(copia);

  copia
    .animate(vuelo(x, y, 32 / desde.width), { duration: duracion, easing: 'cubic-bezier(0.45, 0, 0.25, 1)' })
    .finished.then(() => bolsa.animate(llegada, { duration: tiempoLlegada, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }))
    .catch(() => {})
    .finally(() => copia.remove());
}
