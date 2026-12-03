import Encabezado from './Encabezado';
import Pie from './Pie';
import WhatsAppFlotante from './WhatsAppFlotante';

// Estructura común de una demo: aviso, encabezado, contenido, pie y botón de WhatsApp.
export default function Plantilla({ negocio, logo, enlaces, forma, acciones, columnasPie, mensajeWhatsApp, children }) {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only rounded-control bg-white font-bold text-tinta shadow-lg focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-3"
      >
        Saltar al contenido
      </a>
      <p className="flex flex-wrap items-center justify-center gap-x-3 bg-franja px-4 text-center text-sm font-semibold text-sobre-franja">
        <span>{negocio.aviso}</span>
        <a href="/" className="inline-flex min-h-11 items-center underline focus-visible:-outline-offset-4 focus-visible:outline-current">
          Ver otras demos
        </a>
      </p>
      <Encabezado marca={negocio.nombre} logo={logo} enlaces={enlaces} forma={forma} acciones={acciones} />
      <main id="contenido" tabIndex={-1} className="scroll-mt-(--alto-encabezado)">
        {children}
      </main>
      <Pie negocio={negocio} columnas={columnasPie} />
      <WhatsAppFlotante mensaje={mensajeWhatsApp} />
    </>
  );
}
