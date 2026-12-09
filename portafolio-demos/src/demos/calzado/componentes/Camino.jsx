import Seccion from '../../../plantilla/Seccion';
import Huellas from './Huellas';

const PASOS_ENTRE = 4;

// Cómo pedir: tres pasos unidos por huellas que avanzan al desplazar la página.
export default function Camino({ id, titulo, puntos }) {
  return (
    <Seccion id={id} titulo={titulo} tono="oscuro">
      <ol className="camino grid gap-8 md:grid-cols-3">
        {puntos.map((p, i) => (
          <li key={p.titulo}>
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="font-display text-7xl leading-none font-titulo text-(--color-numero) tabular-nums">
                {i + 1}
              </span>
              {i < puntos.length - 1 && <Huellas cantidad={PASOS_ENTRE} desde={i * PASOS_ENTRE} className="text-(--color-chispa)" />}
            </div>
            <h3 className="mt-3 font-display text-2xl leading-tight font-titulo">{p.titulo}</h3>
            <p className="mt-2 max-w-prose">{p.texto}</p>
          </li>
        ))}
      </ol>
    </Seccion>
  );
}
