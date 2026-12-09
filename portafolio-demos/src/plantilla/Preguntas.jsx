import Seccion from './Seccion';

export default function Preguntas({ id = 'preguntas', titulo = 'Preguntas frecuentes', intro, tono = 'superficie', centrado, preguntas }) {
  return (
    <Seccion id={id} titulo={titulo} intro={intro} tono={tono} centrado={centrado}>
      <div className={`max-w-3xl space-y-2 ${centrado ? 'mx-auto' : ''}`}>
        {preguntas.map((p) => (
          <details key={p.pregunta} className="rounded-tarjeta bg-campo px-4 text-tinta [--foco:var(--color-tinta)]">
            <summary className="min-h-12 cursor-pointer py-3 font-semibold">{p.pregunta}</summary>
            <p className="max-w-prose pb-4 text-tinta-suave">{p.respuesta}</p>
          </details>
        ))}
      </div>
    </Seccion>
  );
}
