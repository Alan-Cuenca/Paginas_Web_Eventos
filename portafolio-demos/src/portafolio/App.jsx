import BotonWhatsApp from '../plantilla/BotonWhatsApp';
import { portafolio } from './datos';
import Miniatura from './Miniatura';

// Cada demo que tenga ficha.js aparece aquí.
const fichas = Object.entries(import.meta.glob('../demos/*/ficha.js', { eager: true, import: 'default' }))
  .map(([ruta, ficha]) => ({ ...ficha, id: ruta.split('/').at(-2) }))
  .sort((a, b) => a.orden - b.orden);

export default function App() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only rounded-control bg-white font-bold shadow-lg focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-3"
      >
        Saltar al contenido
      </a>

      <header className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <p className="text-lg font-bold">{portafolio.nombre}</p>
      </header>

      <main id="contenido" tabIndex={-1}>
        <div className="mx-auto max-w-6xl px-4 pt-8 pb-8 sm:px-6 md:pt-16 md:pb-12">
          <h1 className="max-w-3xl text-4xl leading-tight font-titulo tracking-tight text-balance md:text-6xl">
            {portafolio.titulo}
          </h1>
          <p className="mt-4 max-w-prose text-lg text-tinta-suave">{portafolio.texto}</p>
          <BotonWhatsApp mensaje={portafolio.mensaje} className="mt-6 sm:inline-flex">
            {portafolio.boton}
          </BotonWhatsApp>
        </div>

        <section aria-labelledby="titulo-demos" className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 md:pb-20">
          <h2 id="titulo-demos" className="sr-only">
            Demos por rubro
          </h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {fichas.map((f) => (
              <li key={f.id} className="flex flex-col overflow-hidden rounded-tarjeta border border-linea bg-campo">
                <Miniatura miniatura={f.miniatura} />
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-2xl font-titulo">{f.rubro}</h3>
                  <p className="mt-1 mb-4 text-tinta-suave">{f.descripcion}</p>
                  <a
                    href={`/${f.id}/`}
                    aria-label={`Ver demo de ${f.rubro.toLowerCase()}`}
                    className="mt-auto flex min-h-12 items-center justify-center rounded-control bg-accion px-4 font-bold text-sobre-accion hover:bg-accion-hover active:bg-accion-hover"
                  >
                    Ver demo
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="titulo-contacto" className="bg-pie text-white">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20">
            <h2 id="titulo-contacto" className="titulo-seccion">
              {portafolio.cierre.titulo}
            </h2>
            <p className="mt-3 max-w-prose text-lg text-white/85">{portafolio.cierre.texto}</p>
            <BotonWhatsApp mensaje={portafolio.mensaje} className="mt-6 sm:inline-flex">
              {portafolio.boton}
            </BotonWhatsApp>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-4 py-6 text-sm text-tinta-suave sm:px-6">
        <p>{portafolio.nota}</p>
      </footer>
    </>
  );
}
