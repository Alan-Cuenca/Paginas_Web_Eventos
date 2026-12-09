const tonos = {
  fondo: { seccion: '', intro: 'text-tinta-suave' },
  superficie: { seccion: 'bg-superficie', intro: 'text-tinta-suave' },
  campo: { seccion: 'bg-campo', intro: 'text-tinta-suave' },
  oscuro: { seccion: 'bg-pie text-white [--foco:white]', intro: 'text-white/85' },
  accion: { seccion: 'bg-accion text-sobre-accion [--foco:var(--color-sobre-accion)]', intro: '' },
  acento: { seccion: 'bg-acento text-sobre-acento', intro: '' },
};

// Sección con título, introducción y fondo elegido por nombre.
export default function Seccion({ id, titulo, intro, tono = 'fondo', centrado = false, children }) {
  const estilo = tonos[tono];
  const idTitulo = `titulo-${id}`;

  return (
    <section id={id} aria-labelledby={idTitulo} className={estilo.seccion}>
      <div className="caja py-12 md:py-20">
        <div className={centrado ? 'text-center' : ''}>
          <h2 id={idTitulo} className="titulo-seccion">
            {titulo}
          </h2>
          {intro && <p className={`mt-3 max-w-prose ${estilo.intro} ${centrado ? 'mx-auto' : ''}`}>{intro}</p>}
        </div>
        <div className="mt-6 md:mt-8">{children}</div>
      </div>
    </section>
  );
}
