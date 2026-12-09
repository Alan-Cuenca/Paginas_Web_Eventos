import { volarALaBolsa } from '../../../plantilla/utils/movimiento';

export { conMovimiento, conTransicion, filtrosConTransicion } from '../../../plantilla/utils/movimiento';

// El zapato salta a la bolsa dando una voltereta, y la bolsa rebota.
export const saltarALaBolsa = () =>
  volarALaBolsa({
    imagen: '.imagen-zapato',
    duracion: 620,
    vuelo: (x, y, escala) => [
      { transform: 'translate(0, 0) scale(1) rotate(0deg)' },
      { transform: `translate(${x * 0.4}px, ${y * 0.6 - 56}px) scale(0.45) rotate(-14deg)`, offset: 0.45 },
      { transform: `translate(${x}px, ${y}px) scale(${escala}) rotate(10deg)`, opacity: 0.5 },
    ],
    llegada: [{ scale: 1, rotate: '0deg' }, { scale: 1.35, rotate: '-14deg' }, { scale: 0.92, rotate: '8deg' }, { scale: 1, rotate: '0deg' }],
    tiempoLlegada: 450,
  });
