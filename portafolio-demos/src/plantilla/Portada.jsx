import Accion from './Accion';

const tonos = {
  fondo: { seccion: '', texto: 'text-tinta-suave' },
  superficie: { seccion: 'bg-superficie', texto: 'text-tinta-suave' },
  oscuro: { seccion: 'bg-pie text-white [--foco:white]', texto: 'text-white/90' },
};

function Acciones({ acciones, centrado }) {
  if (!acciones?.length) return null;
  return (
    <div className={`mt-6 flex flex-col gap-2 sm:flex-row ${centrado ? 'justify-center' : ''}`}>
      {acciones.map((a) => (
        <Accion key={a.texto} accion={a} />
      ))}
    </div>
  );
}

// Portada con cuatro formas:
//   'dividida'  texto a la izquierda y visual a la derecha
//   'centrada'  texto al centro y visual debajo, a todo el ancho
//   'lateral'   texto a la izquierda y un panel (por ejemplo, un formulario) a la derecha
//   'inmersiva' texto sobre un cielo, un paisaje a todo el ancho y "extra" debajo.
//               El color del cielo lo define la demo con la clase "fondo-portada" en su tema.css.
export default function Portada({ forma = 'dividida', tono = 'fondo', titulo, texto, antes, acciones, visual, extra }) {
  const estilo = tonos[tono];
  const encabezado = (
    <h1 id="titulo-inicio" className="titulo-portada">
      {titulo}
    </h1>
  );

  if (forma === 'centrada') {
    return (
      <section id="inicio" aria-labelledby="titulo-inicio" className={`pt-8 pb-8 md:pt-16 ${estilo.seccion}`}>
        <div className="caja max-w-3xl text-center">
          {antes}
          {encabezado}
          <p className={`mx-auto mt-4 max-w-md text-lg text-balance ${estilo.texto}`}>{texto}</p>
          <Acciones acciones={acciones} centrado />
          {extra}
        </div>
        {visual}
      </section>
    );
  }

  if (forma === 'inmersiva') {
    return (
      <section id="inicio" aria-labelledby="titulo-inicio" className="bg-pie text-white [--foco:white]">
        <div className="fondo-portada">
          <div className="caja pt-10 pb-2 md:pt-16">
            <div className="max-w-2xl">
              {antes}
              {encabezado}
              <p className="mt-4 max-w-md text-lg">{texto}</p>
              <Acciones acciones={acciones} />
            </div>
          </div>
          <div className="h-48 md:h-64">{visual}</div>
        </div>
        <div className="caja pb-8 md:pb-12">{extra}</div>
      </section>
    );
  }

  const columnas = forma === 'lateral' ? 'md:grid-cols-[1.1fr_1fr] md:items-start md:py-16' : 'items-center md:grid-cols-2';

  return (
    <section id="inicio" aria-labelledby="titulo-inicio" className={estilo.seccion}>
      <div className={`caja grid grid-cols-1 gap-8 pt-8 pb-12 md:py-12 ${columnas}`}>
        <div>
          {antes}
          {encabezado}
          <p className={`mt-4 max-w-md text-lg ${estilo.texto}`}>{texto}</p>
          <Acciones acciones={acciones} />
          {extra}
        </div>
        {visual}
      </div>
    </section>
  );
}
