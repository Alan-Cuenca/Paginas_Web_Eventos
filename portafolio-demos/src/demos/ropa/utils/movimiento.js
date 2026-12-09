import { useEffect, useRef } from 'react';
import { conMovimiento, volarALaBolsa } from '../../../plantilla/utils/movimiento';

// La prenda se dobla en dos, cae en la bolsa y la bolsa se columpia como colgada.
export const doblarALaBolsa = () =>
  volarALaBolsa({
    imagen: '.imagen-prenda',
    duracion: 760,
    vuelo: (x, y, escala) => [
      { transform: 'translate(0, 0) scale(1, 1)' },
      { transform: 'translate(0, -8%) scale(0.85, 0.45)', offset: 0.28 },
      { transform: `translate(${x * 0.2}px, ${y * 0.3 - 24}px) scale(0.42, 0.26) rotate(6deg)`, offset: 0.52 },
      { transform: `translate(${x}px, ${y}px) scale(${escala}) rotate(-8deg)`, opacity: 0.4 },
    ],
    llegada: [0, 18, -13, 8, -4, 0].map((grados) => ({ rotate: `${grados}deg`, transformOrigin: '50% 0' })),
    tiempoLlegada: 800,
  });

// El vaivén del perchero: un resorte que recibe empujones según la velocidad
// con que se desliza. Escribe el ángulo en la variable --vaiven.
export function useVaiven() {
  const ref = useRef(null);

  useEffect(() => {
    const riel = ref.current;
    if (!conMovimiento()) return undefined;
    let angulo = 0;
    let velocidad = -0.8; // el primer empujón, al colgarse las prendas
    let cuadro = 0;
    let antes = null;
    let previo = riel.scrollLeft;

    const paso = (ahora) => {
      // Pasos de 16 ms, para que se meza igual en pantallas de 60 y de 120 Hz.
      let pendiente = antes === null ? 16 : Math.min(64, ahora - antes);
      antes = ahora;
      for (; pendiente > 8; pendiente -= 16) {
        velocidad = (velocidad - 0.035 * angulo) * 0.92;
        angulo = Math.max(-6, Math.min(6, angulo + velocidad));
      }
      const quieto = Math.abs(angulo) < 0.08 && Math.abs(velocidad) < 0.08;
      riel.style.setProperty('--vaiven', quieto ? '0deg' : `${angulo.toFixed(2)}deg`);
      if (quieto) antes = null;
      cuadro = quieto ? 0 : requestAnimationFrame(paso);
    };
    const empujar = () => {
      const avance = riel.scrollLeft - previo;
      previo = riel.scrollLeft;
      // Las prendas se quedan atrás: al avanzar, el bajo gira hacia donde venían
      // (un ángulo negativo lo lleva a la derecha).
      velocidad = Math.max(-0.9, Math.min(0.9, velocidad - avance * 0.012));
      if (!cuadro) cuadro = requestAnimationFrame(paso);
    };

    cuadro = requestAnimationFrame(paso);
    riel.addEventListener('scroll', empujar, { passive: true });
    return () => {
      cancelAnimationFrame(cuadro);
      riel.removeEventListener('scroll', empujar);
    };
  }, []);

  return ref;
}
