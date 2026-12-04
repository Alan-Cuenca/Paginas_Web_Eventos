import { lazy, Suspense, useEffect, useRef, useState } from 'react';

const Calculadora = lazy(() => import('./CalculadoraTalla').catch(() => ({ default: SinCalculadora })));

function SinCalculadora() {
  return <p className="rounded-tarjeta bg-superficie p-4">No pudimos cargar la calculadora. Usa las tablas de tallas o vuelve a cargar la página.</p>;
}

// La calculadora se descarga solo cuando hace falta, para no cargar la primera visita.
// Con "alAcercarse" espera a que la persona esté cerca de ella.
export default function CalculadoraPerezosa({ alAcercarse = false, ...props }) {
  const [lista, setLista] = useState(!alAcercarse);
  const hueco = useRef(null);

  useEffect(() => {
    if (lista) return undefined;
    const vigia = new IntersectionObserver(([entrada]) => entrada.isIntersecting && setLista(true), { rootMargin: '600px' });
    vigia.observe(hueco.current);
    return () => vigia.disconnect();
  }, [lista]);

  const espera = (
    <p role="status" className={`rounded-tarjeta bg-superficie p-4 ${alAcercarse ? 'min-h-194 md:min-h-127' : ''}`}>
      Cargando la calculadora…
    </p>
  );

  return <div ref={hueco}>{lista ? <Suspense fallback={espera}><Calculadora {...props} /></Suspense> : espera}</div>;
}
