import { Fragment } from 'react';

// La dedicatoria se escribe letra por letra, como con manga. Cada letra nueva
// se anima sola; el lector de pantalla recibe el texto completo, de corrido.
export default function Dedicatoria({ texto }) {
  const palabras = texto.split(' ');
  // Posición de la primera letra de cada palabra dentro del texto.
  const inicios = palabras.map((_, i) => palabras.slice(0, i).join(' ').length + (i ? 1 : 0));

  return (
    <>
      <span className="sr-only">{texto}</span>
      <span aria-hidden="true">
        {palabras.map((palabra, i) => (
          <Fragment key={inicios[i]}>
            {i > 0 && ' '}
            <span className="inline-block max-w-full">
              {[...palabra].map((letra, j) => (
                <span key={inicios[i] + j} className="letra" style={{ '--n': inicios[i] + j }}>
                  {letra}
                </span>
              ))}
            </span>
          </Fragment>
        ))}
      </span>
    </>
  );
}
