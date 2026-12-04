import { useEffect } from 'react';
import BarraAcciones from './BarraAcciones';
import Encabezado from './Encabezado';
import Enlace from './Enlace';
import Pie from './Pie';
import WhatsAppFlotante from './WhatsAppFlotante';
import { useTema } from './utils/useTema';

// Estructura común de una demo: tema, aviso, encabezado, contenido, pie y accesos a WhatsApp.
// Con negocio.aviso vacío (sitio de un cliente) desaparecen las referencias a la demo.
export default function DemoLayout({
  tema,
  negocio,
  pagina,
  enlaces,
  forma,
  accion,
  acciones,
  columnasPie,
  mensajeWhatsApp,
  barra,
  children,
}) {
  useTema({ tema, ...pagina, icono: negocio.logo });

  // El contenido llega después de cargar la demo: aquí se atiende el enlace con #sección.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    // Salto inmediato: con desplazamiento suave, al llegar la letra propia la página
    // cambia de alto y el destino queda corrido.
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <div className={barra ? 'pb-16 md:pb-0' : ''}>
      <a
        href="#contenido"
        className="sr-only rounded-control bg-white font-bold text-black shadow-lg focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-3"
      >
        Saltar al contenido
      </a>
      {negocio.aviso && (
        <p className="flex flex-wrap items-center justify-center gap-x-3 bg-franja px-4 text-center text-sm font-semibold text-sobre-franja">
          <span>{negocio.aviso}</span>
          <Enlace
            a="/"
            className="inline-flex min-h-11 items-center underline focus-visible:-outline-offset-4 focus-visible:outline-current"
          >
            Ver otras demos
          </Enlace>
        </p>
      )}
      <Encabezado
        marca={negocio.nombre}
        logo={negocio.logo}
        enlaces={enlaces}
        forma={forma}
        accion={accion}
        acciones={acciones}
      />
      <main id="contenido" tabIndex={-1} className="scroll-mt-(--alto-encabezado)">
        {children}
      </main>
      <Pie negocio={negocio} columnas={columnasPie} />
      <WhatsAppFlotante mensaje={mensajeWhatsApp} soloEscritorio={Boolean(barra)} />
      {barra && <BarraAcciones items={barra} />}
    </div>
  );
}
