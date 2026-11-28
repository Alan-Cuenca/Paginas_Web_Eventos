import Catalogo from './components/Catalogo';
import Contacto from './components/Contacto';
import Encabezado from './components/Encabezado';
import BuscadorTalla from './components/BuscadorTalla';
import Categorias from './components/Categorias';
import Destacados from './components/Destacados';
import Portada from './components/Portada';
import Nosotros from './components/Nosotros';
import { negocio } from './data/negocio';
import { useFiltros } from './utils/useFiltros';

export default function App() {
  const filtros = useFiltros();

  function irA(id) {
    // Espera a que se pinte el filtro antes de desplazar.
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }

  function elegirCategoria(id) {
    filtros.cambiarCategoria(id);
    irA('catalogo');
  }

  function verProducto(producto) {
    filtros.limpiar();
    irA(`producto-${producto.id}`);
  }

  return (
    <>
      <a
        href="#contenido"
        className="sr-only rounded-xl bg-white font-bold text-tinta shadow-lg focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-3"
      >
        Saltar al contenido
      </a>
      <p className="bg-cinta px-4 py-2 text-center text-sm font-semibold">{negocio.aviso}</p>
      <Encabezado />
      <main id="contenido" tabIndex={-1} className="scroll-mt-28 md:scroll-mt-16">
        <Portada />
        <BuscadorTalla {...filtros} />
        <Categorias onElegir={elegirCategoria} />
        <Destacados onAbrir={verProducto} />
        <Catalogo {...filtros} />
        <Nosotros />
        <Contacto />
      </main>
      <footer className="bg-tinta py-8 text-sm text-white/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-display text-2xl font-semibold text-white">{negocio.lema}</p>
          <p className="mt-2">
            © {new Date().getFullYear()} <span translate="no">{negocio.nombre}</span>
          </p>
          <p className="mt-1">Sitio de demostración: la marca, los productos y los precios son ficticios.</p>
        </div>
      </footer>
    </>
  );
}
