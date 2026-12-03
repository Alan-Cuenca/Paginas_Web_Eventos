import { useEffect } from 'react';
import { demos } from '../demos/registro';
import BotonWhatsApp from '../plantilla/BotonWhatsApp';
import Filtros from '../plantilla/Filtros';
import Seccion from '../plantilla/Seccion';
import { claseAccion } from '../plantilla/utils/clases';
import { useFiltros } from '../plantilla/utils/useFiltros';
import { enlaceWhatsApp, numeroWhatsApp } from '../plantilla/utils/whatsapp';
import { grupos, portafolio as textos } from './datos';
import TarjetaDemo from './TarjetaDemo';

const filtrosDemos = [
  {
    id: 'rubro',
    etiqueta: 'Filtrar por rubro',
    tipo: 'chips',
    porDefecto: 'todos',
    opciones: [{ id: 'todos', nombre: 'Todos' }, ...grupos.filter((g) => demos.some((d) => d.grupo === g.id))],
    coincide: (demo, grupo) => demo.grupo === grupo,
  },
];

const anio = new Date().getFullYear();

const enlaces = [
  { texto: 'Demos', href: '#demos' },
  { texto: 'Servicio', href: '#servicio' },
  { texto: 'Contacto', href: '#contacto' },
];

export default function Inicio() {
  const filtros = useFiltros(filtrosDemos, demos);
  const total = filtros.visibles.length;

  // La página se dibuja después de cargar: aquí se atiende el enlace con #sección.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <div className="[--alto-encabezado:4.5rem]">
      <a
        href="#contenido"
        className="sr-only rounded-control bg-white font-bold text-black shadow-lg focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-3"
      >
        Saltar al contenido
      </a>

      <header className="sticky top-0 z-20 border-b border-tinta/15 bg-fondo">
        <div className="caja flex h-18 items-center justify-between gap-4">
          <a href="#contenido" className="flex min-h-11 items-center rounded-control text-lg font-titulo" translate="no">
            {textos.nombre}
          </a>
          <div className="flex items-center gap-2">
            <nav aria-label="Secciones" className="hidden md:block">
              <ul className="flex">
                {enlaces.map((e) => (
                  <li key={e.href}>
                    <a href={e.href} className="flex min-h-11 items-center rounded-control px-4 font-semibold hover:bg-superficie">
                      {e.texto}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            {numeroWhatsApp && (
              <a
                href={enlaceWhatsApp(textos.mensaje)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp: escribirle a Alan"
                className="flex min-h-11 items-center rounded-control bg-whatsapp px-4 font-bold text-white hover:bg-whatsapp-oscuro active:bg-whatsapp-oscuro"
              >
                WhatsApp
              </a>
            )}
          </div>
        </div>
      </header>

      <main id="contenido" tabIndex={-1} className="scroll-mt-(--alto-encabezado)">
        <section aria-labelledby="titulo-inicio">
          <div className="caja grid items-center gap-12 py-12 md:py-20 lg:grid-cols-[3fr_2fr]">
            <div>
              <h1 id="titulo-inicio" className="titulo-portada">
                {textos.titulo} <span className="bg-linear-to-t from-acento from-40% to-transparent to-40% px-1">{textos.destacado}</span>
              </h1>
              <p className="mt-6 max-w-prose text-lg">
                Soy <strong>{textos.nombre}</strong>, {textos.oficio}.
              </p>
              <p className="mt-2 max-w-prose text-tinta-suave">{textos.texto}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href="#demos" className={claseAccion('principal')}>
                  Ver las demos
                </a>
                <BotonWhatsApp mensaje={textos.mensaje}>{textos.boton}</BotonWhatsApp>
              </div>
            </div>
            <div className="hidden lg:block">
              <p className="text-sm font-semibold text-tinta-suave">{textos.mensajes.titulo}</p>
              <ul className="mt-3 flex flex-col items-end gap-3">
                {textos.mensajes.ejemplos.map((m) => (
                  <li key={m} className="max-w-80 rounded-tarjeta border border-tinta/15 bg-campo px-4 py-3 shadow-sm">
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <Seccion id="demos" titulo={textos.demos.titulo} intro={textos.demos.intro} tono="superficie">
          <Filtros filtros={filtros} />
          <p role="status" className="mt-4 text-sm text-tinta-suave">
            {total === 1 ? '1 demo' : `${total} demos`}
          </p>
          <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtros.visibles.map((d) => (
              <li key={d.slug}>
                <TarjetaDemo demo={d} boton={textos.demos.boton} />
              </li>
            ))}
          </ul>
        </Seccion>

        <Seccion id="servicio" titulo={textos.servicio.titulo}>
          <ul className="grid gap-x-12 gap-y-8 md:grid-cols-2">
            {textos.servicio.puntos.map((p) => (
              <li key={p.titulo} className="border-t-4 border-tinta pt-4">
                <h3 className="text-xl font-titulo">{p.titulo}</h3>
                <p className="mt-2 max-w-prose text-tinta-suave">{p.texto}</p>
              </li>
            ))}
          </ul>
        </Seccion>

        <Seccion id="contacto" titulo={textos.cierre.titulo} intro={textos.cierre.texto} tono="oscuro" centrado>
          <BotonWhatsApp mensaje={textos.mensaje} className="mx-auto max-w-sm">
            {textos.boton}
          </BotonWhatsApp>
        </Seccion>
      </main>

      <footer className="border-t border-white/25 bg-pie py-6 text-sm text-white/85">
        <p className="caja text-center">
          © {anio} <span translate="no">{textos.nombre}</span>, {textos.oficio}.
        </p>
      </footer>
    </div>
  );
}
