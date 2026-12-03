import { useState } from 'react';
import Contacto from '../../plantilla/Contacto';
import Dialogo from '../../plantilla/Dialogo';
import Icono from '../../plantilla/Icono';
import Plantilla from '../../plantilla/Plantilla';
import Bolsa from './componentes/Bolsa';
import BuscadorTalla from './componentes/BuscadorTalla';
import CatalogoCalzado from './componentes/CatalogoCalzado';
import Categorias from './componentes/Categorias';
import ComoPedir from './componentes/ComoPedir';
import Destacados from './componentes/Destacados';
import DetalleProducto from './componentes/DetalleProducto';
import GuiaTallas from './componentes/GuiaTallas';
import Nosotros from './componentes/Nosotros';
import Portada from './componentes/Portada';
import Preguntas from './componentes/Preguntas';
import { negocio } from './datos';
import { useBolsa } from './utils/useBolsa';
import { useFiltros } from './utils/useFiltros';

const enlaces = [
  { href: '#catalogo', texto: 'Catálogo' },
  { href: '#como-pedir', texto: 'Cómo pedir' },
  { href: '#guia-tallas', texto: 'Tallas' },
  { href: '#contacto', texto: 'Contacto' },
];

const columnasPie = [
  {
    titulo: 'Tienda',
    enlaces: [
      { href: '#catalogo', texto: 'Catálogo' },
      { href: '#categorias', texto: 'Categorías' },
      { href: '#nosotros', texto: 'Sobre nosotros' },
    ],
  },
  {
    titulo: 'Ayuda',
    enlaces: [
      { href: '#como-pedir', texto: 'Cómo pedir' },
      { href: '#guia-tallas', texto: 'Guía de tallas' },
      { href: '#preguntas', texto: 'Preguntas frecuentes' },
    ],
  },
];

const estiloAccion =
  'relative flex size-11 cursor-pointer items-center justify-center rounded-control hover:bg-superficie active:bg-superficie';

const consulta = `Hola ${negocio.nombre}, tengo una consulta.`;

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

  const { unidades } = bolsa;
  const acciones = (
    <>
      <button type="button" onClick={buscar} aria-label="Buscar en el catálogo" className={estiloAccion}>
        <Icono nombre="buscar" />
      </button>
      <button
        type="button"
        onClick={verBolsa}
        aria-label={`Abrir mi bolsa: ${unidades} ${unidades === 1 ? 'producto' : 'productos'}`}
        className={estiloAccion}
      >
        <Icono nombre="bolsa" />
        {unidades > 0 && (
          <span
            aria-hidden="true"
            className="absolute top-0 right-0 flex h-6 min-w-6 items-center justify-center rounded-full bg-accion px-1 text-sm font-bold text-sobre-accion tabular-nums"
          >
            {unidades}
          </span>
        )}
      </button>
    </>
  );

  return (
    <>
      <Plantilla
        negocio={negocio}
        logo="/calzado/favicon.svg"
        enlaces={enlaces}
        acciones={acciones}
        columnasPie={columnasPie}
        mensajeWhatsApp={consulta}
      >
        <Portada />
        <BuscadorTalla filtros={filtros} />
        <Categorias onElegir={elegirCategoria} />
        <Destacados onAbrir={setProducto} />
        <CatalogoCalzado filtros={filtros} onAbrir={setProducto} />
        <ComoPedir />
        <GuiaTallas />
        <Preguntas />
        <Nosotros />
        <Contacto negocio={negocio} mensaje={consulta} />
      </Plantilla>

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
