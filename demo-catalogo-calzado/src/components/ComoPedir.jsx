import { pasos } from '../data/ayuda';

export default function ComoPedir() {
  return (
    <section id="como-pedir" aria-labelledby="titulo-como-pedir" className="bg-tinta text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20">
        <h2 id="titulo-como-pedir" className="font-display text-5xl font-bold text-balance">
          Cómo pedir
        </h2>
        {/* Se numeran porque son pasos en orden. */}
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {pasos.map((p, i) => (
            <li key={p.titulo} className="flex gap-4 md:flex-col">
              <span aria-hidden="true" className="font-display text-6xl leading-none font-bold text-cinta">
                {i + 1}
              </span>
              <div>
                <h3 className="font-display text-3xl leading-tight font-semibold">{p.titulo}</h3>
                <p className="mt-2 max-w-prose text-white/90">{p.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
