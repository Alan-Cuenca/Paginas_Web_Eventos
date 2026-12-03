import { tiempos } from '../datos';

export default function Tiempos() {
  return (
    <section id="tiempos" aria-labelledby="titulo-tiempos" className="bg-mantequilla">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20">
        <h2 id="titulo-tiempos" className="titulo-seccion">
          Pide con tiempo
        </h2>
        <dl className="mt-6 grid gap-3 md:grid-cols-3 md:gap-4">
          {tiempos.map((t) => (
            <div key={t.que} className="rounded-tarjeta bg-campo p-5">
              <dt className="font-display text-xl leading-snug font-titulo">{t.que}</dt>
              <dd className="mt-2">{t.cuando}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm">Condiciones de ejemplo para la demostración.</p>
      </div>
    </section>
  );
}
