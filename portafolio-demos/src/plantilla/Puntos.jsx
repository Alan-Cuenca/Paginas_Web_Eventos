import Seccion from './Seccion';

const formas = {
  // Pasos en orden, numerados.
  pasos: (puntos) => (
    <ol className="grid gap-8 md:grid-cols-3">
      {puntos.map((p, i) => (
        <li key={p.titulo} className="flex gap-4 md:flex-col">
          <span aria-hidden="true" className="font-display text-6xl leading-none font-titulo text-(--color-numero,currentColor)">
            {i + 1}
          </span>
          <div>
            <h3 className="font-display text-2xl leading-tight font-titulo">{p.titulo}</h3>
            <p className="mt-2 max-w-prose">{p.texto}</p>
          </div>
        </li>
      ))}
    </ol>
  ),
  // Un dato grande con su explicación.
  cifras: (puntos) => (
    <ul className="grid gap-8 md:grid-cols-3">
      {puntos.map((p) => (
        <li key={p.titulo} className="mx-auto max-w-64 text-center">
          <p className="font-display text-4xl font-titulo">{p.titulo}</p>
          <p className="mt-2 text-balance">{p.texto}</p>
        </li>
      ))}
    </ul>
  ),
  tarjetas: (puntos) => (
    <dl className="grid gap-3 md:grid-cols-3 md:gap-4">
      {puntos.map((p) => (
        <div key={p.titulo} className="rounded-tarjeta bg-campo p-5 text-tinta">
          <dt className="font-display text-xl leading-snug font-titulo">{p.titulo}</dt>
          <dd className="mt-2">{p.texto}</dd>
        </div>
      ))}
    </dl>
  ),
  // Recorrido vertical.
  linea: (puntos) => (
    <ol className="ml-3 max-w-2xl border-l-4 border-acento">
      {puntos.map((p) => (
        <li key={p.titulo} className="relative pb-8 pl-6 last:pb-0">
          <span aria-hidden="true" className="absolute top-1 -left-3 size-5 rounded-full border-4 border-acento bg-campo" />
          <h3 className="font-display text-xl leading-snug font-titulo">{p.titulo}</h3>
          <p className="mt-1">{p.texto}</p>
        </li>
      ))}
    </ol>
  ),
};

export default function Puntos({ forma = 'tarjetas', puntos, nota, children, ...seccion }) {
  return (
    <Seccion {...seccion}>
      {formas[forma](puntos)}
      {children}
      {nota && <p className={`mt-6 text-sm ${forma === 'cifras' ? 'text-center' : ''}`}>{nota}</p>}
    </Seccion>
  );
}
