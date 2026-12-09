import Seccion from '../../../plantilla/Seccion';

// Preguntas frecuentes como acordeón nativo (details y summary): funciona con teclado
// y lector de pantalla sin JavaScript, y se pueden abrir varias a la vez.
export default function PreguntasClinica({ titulo = 'Preguntas frecuentes', intro, preguntas }) {
  return (
    <Seccion id="preguntas" titulo={titulo} intro={intro} tono="superficie">
      <div className="max-w-3xl divide-y divide-superficie rounded-tarjeta bg-campo text-tinta shadow-sm">
        {preguntas.map((p) => (
          <details key={p.pregunta} className="pregunta-clinica">
            <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 rounded-tarjeta px-4 py-3 font-semibold md:px-6">
              <span>{p.pregunta}</span>
              <span aria-hidden="true" className="signo-pregunta">
                <span className="signo-barra" />
                <span className="signo-barra signo-barra-vertical" />
              </span>
            </summary>
            <p className="max-w-prose px-4 pb-5 text-tinta-suave md:px-6">{p.respuesta}</p>
          </details>
        ))}
      </div>
    </Seccion>
  );
}
