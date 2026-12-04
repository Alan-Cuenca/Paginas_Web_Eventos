import '@fontsource/bodoni-moda/latin-500.css';
import '@fontsource/bodoni-moda/latin-500-italic.css';
import Catalogo from '../../plantilla/Catalogo';
import Contacto from '../../plantilla/Contacto';
import DemoLayout from '../../plantilla/DemoLayout';
import GuiaTallas from '../../plantilla/GuiaTallas';
import Portada from '../../plantilla/Portada';
import Preguntas from '../../plantilla/Preguntas';
import Tarjeta from '../../plantilla/Tarjeta';
import BotonBolsa from '../../plantilla/tienda/BotonBolsa';
import VentanasTienda from '../../plantilla/tienda/VentanasTienda';
import { useTienda } from '../../plantilla/tienda/useTienda';
import { rutaFoto } from '../../plantilla/utils/fotos';
import { filtrosConTransicion } from '../../plantilla/utils/movimiento';
import { useFiltros } from '../../plantilla/utils/useFiltros';
import Cabina from './componentes/Cabina';
import FotoColeccion from './componentes/FotoColeccion';
import Perchero from './componentes/Perchero';
import Prenda from './componentes/Prenda';
import Probador from './componentes/Probador';
import TituloVaiven from './componentes/TituloVaiven';
import { filtros as definiciones, negocio, prendas } from './datos';
import * as textos from './textos';
import { doblarALaBolsa } from './utils/movimiento';
import './tema.css';

// La bolsa muestra la foto sola; la ventana de la prenda, el probador completo.
const miniatura = (prenda, color) => <Prenda prenda={prenda} color={color} />;
const probador = (prenda, color) => <Probador prenda={prenda} color={color} />;

// Las fotos son del primer color: al elegir otro, se avisa.
function nota(prenda, color) {
  const principal = prenda.colores[0];
  return rutaFoto('ropa', prenda.id) && color.nombre !== principal.nombre ? `La foto muestra el color ${principal.nombre.toLowerCase()}.` : null;
}

export default function Ropa() {
  const filtros = useFiltros(definiciones, prendas);
  const base = useTienda('boutique-demo-bolsa', prendas);
  // Al agregar, la prenda se dobla y cae en la bolsa.
  const tienda = {
    ...base,
    bolsa: {
      ...base.bolsa,
      agregar: (...pedido) => {
        base.bolsa.agregar(...pedido);
        doblarALaBolsa();
      },
    },
  };

  return (
    <DemoLayout
      tema="ropa"
      forma="centrada"
      negocio={negocio}
      pagina={textos.pagina}
      enlaces={textos.enlaces}
      columnasPie={textos.columnasPie}
      mensajeWhatsApp={textos.consulta}
      acciones={<BotonBolsa unidades={tienda.bolsa.unidades} onClick={tienda.verBolsa} />}
    >
      <Portada
        forma="centrada"
        {...textos.portada}
        titulo={<TituloVaiven texto={textos.portada.titulo} />}
        visual={<Perchero onAbrir={tienda.abrir} />}
      />
      <Catalogo
        {...textos.catalogo}
        centrado
        filtros={filtrosConTransicion(filtros)}
        estiloFiltros="centrado"
        nombres={['prenda', 'prendas']}
        claseRejilla="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-6"
        // El nombre permite que cada prenda viaje a su nuevo lugar al filtrar.
        renderItem={(p) => (
          <div className="prenda flex w-full" style={{ viewTransitionName: `prenda-${p.id}` }}>
            <Tarjeta item={p} media={<FotoColeccion prenda={p} />} onAbrir={tienda.abrir} centrado />
          </div>
        )}
      />
      <Cabina {...textos.probador} />
      <GuiaTallas guia={textos.guiaTallas} />
      <Preguntas intro={textos.preguntas.intro} preguntas={textos.preguntas.lista} />
      <Contacto titulo="La boutique" negocio={negocio} semana={negocio.semana} mensaje={textos.consulta} />

      <VentanasTienda
        tienda={tienda}
        negocio={negocio}
        imagen={probador}
        miniatura={miniatura}
        nota={nota}
        tallaInicial={filtros.valores.talla}
        conGuia
      />
    </DemoLayout>
  );
}
