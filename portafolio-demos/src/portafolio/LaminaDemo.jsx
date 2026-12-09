import Enlace from '../plantilla/Enlace';
import { claseAccion } from '../plantilla/utils/clases';

// Los colores de la ficha reemplazan a los del portafolio solo dentro de la lámina,
// así los botones y textos de la plantilla toman los de la demo.
const temaDe = (c) => ({
  '--color-fondo': c.fondo,
  '--color-tinta': c.tinta,
  '--color-tinta-suave': c.suave,
  '--color-accion': c.accion,
  '--color-accion-hover': c.accionHover,
  '--color-sobre-accion': c.sobreAccion,
});

export default function LaminaDemo({ demo, numero, textos }) {
  const { marca, rubro, descripcion, mensaje, colores, ruta, slug, Miniatura } = demo;
  const titulo = `titulo-${slug}`;

  return (
    <article
      aria-labelledby={titulo}
      style={temaDe(colores)}
      className="lamina-contenido grid overflow-hidden rounded-tarjeta border border-tinta/20 bg-fondo text-tinta shadow-lg md:grid-cols-2"
    >
      {/* En celular el dibujo se recorta a lo ancho para que la lámina quepa en la pantalla. */}
      <div className="flex aspect-video items-center overflow-hidden md:order-2 md:aspect-auto">
        <Miniatura />
      </div>
      <div className="flex flex-col p-4 md:p-8">
        <div className="flex items-baseline gap-3">
          <span className="font-titulo text-2xl tabular-nums text-tinta-suave" aria-hidden="true">
            {numero}
          </span>
          <h3 id={titulo} tabIndex={-1} className="rounded-control text-3xl font-titulo" translate="no">
            {marca}
          </h3>
        </div>
        <p className="font-semibold text-tinta-suave">{rubro}</p>
        <p className="mt-3 max-w-prose">{descripcion}</p>
        <figure className="mt-4 rounded-tarjeta md:mb-6 bg-campo px-4 py-3 text-tinta shadow-sm">
          <figcaption className="text-sm font-semibold text-tinta-suave">{textos.ejemplo}</figcaption>
          <blockquote className="mt-1">{mensaje}</blockquote>
        </figure>
        <Enlace a={ruta} aria-label={`${textos.boton}: ${marca}, ${rubro.toLowerCase()}`} className={`mt-6 md:mt-auto md:self-start ${claseAccion('principal')}`}>
          {textos.boton}
        </Enlace>
      </div>
    </article>
  );
}
