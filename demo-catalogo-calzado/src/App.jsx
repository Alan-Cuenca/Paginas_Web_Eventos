import { useState } from 'react';
import Bolsa from './components/Bolsa';
import BuscadorTalla from './components/BuscadorTalla';
import Catalogo from './components/Catalogo';
import ComoPedir from './components/ComoPedir';
import Categorias from './components/Categorias';
import Contacto from './components/Contacto';
import Destacados from './components/Destacados';
import DetalleProducto from './components/DetalleProducto';
import Dialogo from './components/Dialogo';
import Encabezado from './components/Encabezado';
import GuiaTallas from './components/GuiaTallas';
import Nosotros from './components/Nosotros';
import Pie from './components/Pie';
import Portada from './components/Portada';
import Preguntas from './components/Preguntas';
import WhatsAppFlotante from './components/WhatsAppFlotante';
import { negocio } from './data/negocio';
import { useBolsa } from './utils/useBolsa';
import { useFiltros } from './utils/useFiltros';

// Espera a que se pinte el cambio antes de desplazar.
const irA = (id) => requestAnimationFrame(() => document.getElementById(id).scrollIntoView());

export default function App() {
  const filtros = useFiltros();
  const bolsa = useBolsa();
  const [producto, setProducto] = useState(null);
  const [bolsaAbierta, setBolsaAbierta] = useState(false);

  function elegirCategoria(id) {
    filtros.verCategoria(id);
    irA('catalogo');
  }

  function buscar() {
    const campo = document.getElementById('buscar');
    campo.scrollIntoView({ block: 'start' });
    campo.focus({ preventScroll: true });
  }

  function verBolsa() {
    setProducto(null);
    setBolsaAbierta(true);
  }

  function seguirViendo() {
    setBolsaAbierta(false);
    irA('catalogo');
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
      <Encabezado onBuscar={buscar} onBolsa={verBolsa} unidades={bolsa.unidades} />
      <main id="contenido" tabIndex={-1} className="scroll-mt-28 md:scroll-mt-16">
        <Portada />
        <BuscadorTalla filtros={filtros} />
        <Categorias onElegir={elegirCategoria} />
        <Destacados onAbrir={setProducto} />
        <Catalogo filtros={filtros} onAbrir={setProducto} />
        <ComoPedir />
        <GuiaTallas />
        <Preguntas />
        <Nosotros />
        <Contacto />
      </main>
      <Pie />
      <WhatsAppFlotante />

      <Dialogo
        abierto={producto !== null}
        titulo={producto?.nombre ?? ''}
        ancho="md:max-w-3xl"
        onCerrar={() => setProducto(null)}
      >
        {producto && (
          <DetalleProducto
            key={producto.id}
            producto={producto}
            tallaInicial={filtros.talla}
            onAgregar={bolsa.agregar}
            onVerBolsa={verBolsa}
          />
        )}
      </Dialogo>
      <Dialogo abierto={bolsaAbierta} titulo="Mi bolsa" onCerrar={() => setBolsaAbierta(false)}>
        <Bolsa bolsa={bolsa} onSeguir={seguirViendo} />
      </Dialogo>
    </>
  );
}
