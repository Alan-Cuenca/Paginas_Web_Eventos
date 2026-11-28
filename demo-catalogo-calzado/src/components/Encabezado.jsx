import { negocio } from '../data/negocio';
import Icono from './Icono';

const enlaces = [
  { href: '#catalogo', texto: 'Catálogo' },
  { href: '#como-pedir', texto: 'Cómo pedir' },
  { href: '#guia-tallas', texto: 'Tallas' },
  { href: '#contacto', texto: 'Contacto' },
];

const estiloAccion =
  'relative flex size-11 cursor-pointer items-center justify-center rounded-xl hover:bg-niebla active:bg-niebla';

export default function Encabezado({ onBuscar, onBolsa, unidades }) {
  return (
    <header className="sticky top-0 z-20 border-b border-niebla bg-fondo">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-1 px-4 py-2 sm:px-6">
        <a
          href="#inicio"
          className="mr-auto flex min-h-11 items-center gap-2 rounded-xl font-display text-2xl font-bold active:text-tinta-suave"
        >
          <img src="/favicon.svg" alt="" width="32" height="32" />
          <span translate="no">{negocio.nombre}</span>
        </a>

        <nav aria-label="Secciones" className="order-last w-full md:order-none md:w-auto">
          <ul className="flex justify-between gap-1">
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <a
                  href={enlace.href}
                  className="flex min-h-11 items-center justify-center rounded-xl px-2 font-medium whitespace-nowrap text-tinta-suave hover:bg-niebla hover:text-tinta active:bg-niebla md:px-3"
                >
                  {enlace.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex gap-1">
          <button type="button" onClick={onBuscar} aria-label="Buscar en el catálogo" className={estiloAccion}>
            <Icono nombre="buscar" />
          </button>
          <button
            type="button"
            onClick={onBolsa}
            aria-label={`Abrir mi bolsa: ${unidades} ${unidades === 1 ? 'producto' : 'productos'}`}
            className={estiloAccion}
          >
            <Icono nombre="bolsa" />
            {unidades > 0 && (
              <span
                aria-hidden="true"
                className="absolute top-0 right-0 flex h-6 min-w-6 items-center justify-center rounded-full bg-tinta px-1 text-sm font-bold text-white tabular-nums"
              >
                {unidades}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
