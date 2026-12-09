import '@fontsource/barlow-condensed/latin-600.css';
import '@fontsource/barlow-condensed/latin-700-italic.css';
import Catalogo from '../../plantilla/Catalogo';
import Contacto from '../../plantilla/Contacto';
import DemoLayout from '../../plantilla/DemoLayout';
import GuiaTallas from '../../plantilla/GuiaTallas';
import Icono from '../../plantilla/Icono';
import Portada from '../../plantilla/Portada';
import Preguntas from '../../plantilla/Preguntas';
import Seccion from '../../plantilla/Seccion';
import Tarjeta from '../../plantilla/Tarjeta';
import BotonBolsa from '../../plantilla/tienda/BotonBolsa';
import VentanasTienda from '../../plantilla/tienda/VentanasTienda';
import { useTienda } from '../../plantilla/tienda/useTienda';
import { useFiltros } from '../../plantilla/utils/useFiltros';
import BuscadorTalla from './componentes/BuscadorTalla';
import CalculadoraPerezosa from './componentes/CalculadoraPerezosa';
import Camino from './componentes/Camino';
import Huellas from './componentes/Huellas';
import Categorias from './componentes/Categorias';
import Destacados from './componentes/Destacados';
import ImagenProducto from './componentes/ImagenProducto';
import TituloPasos from './componentes/TituloPasos';
import VisualPortada from './componentes/VisualPortada';
import { filtros as definiciones, negocio, productos } from './datos';
import * as textos from './textos';
import { fotoProducto } from './utils/fotos';
import { filtrosConTransicion, saltarALaBolsa } from './utils/movimiento';
import './tema.css';

const imagen = (producto, color) => <ImagenProducto producto={producto} color={color} />;

function nota(producto, color) {
  const foto = fotoProducto(producto, color);
  return foto && foto.color.nombre !== color.nombre ? `La foto muestra el color ${foto.color.nombre.toLowerCase()}.` : null;
}

export default function Calzado() {
  const filtros = useFiltros(definiciones, productos);
  const base = useTienda('calzado-demo-bolsa', productos);
  // Al agregar, el zapato salta a la bolsa.
  const tienda = {
    ...base,
    bolsa: {
      ...base.bolsa,
      agregar: (...pedido) => {
        base.bolsa.agregar(...pedido);
        saltarALaBolsa();
      },
    },
  };

  function elegirCategoria(id) {
    filtros.fijar({ categoria: id });
    requestAnimationFrame(() => document.getElementById('catalogo').scrollIntoView());
  }

  // Desde la calculadora: deja el catálogo mostrando solo lo que hay en esa talla.
  function verTalla(talla, grupo) {
    filtros.fijar({ talla: String(talla), categoria: grupo === 'nino' ? 'nino' : 'todos' });
  }

  function buscar() {
    const campo = document.getElementById('catalogo-q');
    campo.scrollIntoView({ block: 'start' });
    campo.focus({ preventScroll: true });
  }

  const tarjeta = (producto, nombreTransicion) => (
    <div className="zapato flex w-full" style={{ viewTransitionName: nombreTransicion }}>
      <Tarjeta item={producto} media={imagen(producto)} etiqueta={producto.nuevo && 'Nuevo'} onAbrir={tienda.abrir} />
    </div>
  );

  return (
    <DemoLayout
      tema="calzado"
      negocio={negocio}
      pagina={textos.pagina}
      enlaces={textos.enlaces}
      columnasPie={textos.columnasPie}
      mensajeWhatsApp={textos.consulta}
      acciones={
        <>
          <button
            type="button"
            onClick={buscar}
            aria-label="Buscar en el catálogo"
            className="flex size-11 cursor-pointer items-center justify-center rounded-control hover:bg-superficie active:bg-superficie"
          >
            <Icono nombre="buscar" />
          </button>
          <BotonBolsa unidades={tienda.bolsa.unidades} onClick={tienda.verBolsa} />
        </>
      }
    >
      <Portada
        forma="dividida"
        tono="oscuro"
        {...textos.portada}
        titulo={<TituloPasos texto={textos.portada.titulo} />}
        visual={<VisualPortada {...textos.portada} />}
        extra={<Huellas cantidad={7} className="rastro-portada mt-6 text-(--color-chispa)" />}
      />
      <BuscadorTalla filtros={filtros} {...textos.buscadorTalla} />
      <Categorias titulo={textos.titulos.categorias} onElegir={elegirCategoria} />
      <Destacados titulo={textos.titulos.destacados} renderItem={(producto) => tarjeta(producto)} />
      <Catalogo
        titulo={textos.titulos.catalogo}
        filtros={filtrosConTransicion(filtros)}
        estiloFiltros="panel"
        nombres={['modelo', 'modelos']}
        // El nombre permite que cada tarjeta viaje a su nuevo lugar al filtrar.
        renderItem={(producto) => tarjeta(producto, `zapato-${producto.id}`)}
      />
      <Camino id="como-pedir" {...textos.comoPedir} />
      <GuiaTallas guia={textos.guiaTallas}>
        <CalculadoraPerezosa alAcercarse onVer={verTalla} />
      </GuiaTallas>
      <Preguntas intro={textos.preguntas.intro} preguntas={textos.preguntas.lista} />
      <Seccion id="nosotros" titulo={textos.nosotros.titulo}>
        <div className="max-w-prose space-y-3 text-lg">
          {textos.nosotros.parrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Seccion>
      <Contacto negocio={negocio} mensaje={textos.consulta} tono="superficie" />

      <VentanasTienda
        tienda={tienda}
        negocio={negocio}
        imagen={imagen}
        nota={nota}
        tallaInicial={filtros.valores.talla}
        ayudaTalla={({ producto, usar }) => <CalculadoraPerezosa producto={producto} onUsar={usar} />}
      />
    </DemoLayout>
  );
}
