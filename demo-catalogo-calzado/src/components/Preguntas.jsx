import { preguntas } from '../data/ayuda';

export default function Preguntas() {
  return (
    <section id="preguntas" aria-labelledby="titulo-preguntas" className="bg-niebla">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20">
        <h2 id="titulo-preguntas" className="font-display text-5xl font-bold text-balance">
          Preguntas frecuentes
        </h2>
        <p className="mt-2 text-tinta-suave">Respuestas de ejemplo para la demostración.</p>
        <div className="mt-6 max-w-3xl space-y-2">
          {preguntas.map((p) => (
            <details key={p.pregunta} className="rounded-2xl bg-fondo px-4">
              <summary className="min-h-12 cursor-pointer py-3 font-semibold">{p.pregunta}</summary>
              <p className="max-w-prose pb-4 text-tinta-suave">{p.respuesta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
