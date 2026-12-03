import '@fontsource/bodoni-moda/latin-500.css';
import BotonWhatsApp from '../../plantilla/BotonWhatsApp';
import Catalogo from '../../plantilla/Catalogo';
import Contacto from '../../plantilla/Contacto';
import DemoLayout from '../../plantilla/DemoLayout';
import GuiaTallas from '../../plantilla/GuiaTallas';
import Portada from '../../plantilla/Portada';
import Preguntas from '../../plantilla/Preguntas';
import Puntos from '../../plantilla/Puntos';
import Tarjeta from '../../plantilla/Tarjeta';
import BotonBolsa from '../../plantilla/tienda/BotonBolsa';
import VentanasTienda from '../../plantilla/tienda/VentanasTienda';
import { useTienda } from '../../plantilla/tienda/useTienda';
import { useFiltros } from '../../plantilla/utils/useFiltros';
import Perchero from './componentes/Perchero';
import Prenda from './componentes/Prenda';
import { filtros as definiciones, negocio, prendas } from './datos';
import * as textos from './textos';
import './tema.css';

const imagen = (prenda, color) => <Prenda prenda={prenda} color={color} className="max-h-[40dvh] md:max-h-none" />;

export default function Ropa() {
  const filtros = useFiltros(definiciones, prendas);
  const tienda = useTienda('boutique-demo-bolsa', prendas);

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
      <Portada forma="centrada" {...textos.portada} visual={<Perchero onAbrir={tienda.abrir} />} />
      <Catalogo
        {...textos.catalogo}
        centrado
        filtros={filtros}
        estiloFiltros="centrado"
        nombres={['prenda', 'prendas']}
        claseRejilla="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-6"
        renderItem={(p) => <Tarjeta item={p} media={<Prenda prenda={p} />} onAbrir={tienda.abrir} centrado />}
      />
      <Puntos id="probador" forma="cifras" tono="accion" centrado titulo={textos.probador.titulo} puntos={textos.probador.puntos} nota={textos.probador.nota}>
        <BotonWhatsApp mensaje={textos.probador.mensaje} className="mx-auto mt-8 max-w-sm border border-white">
          {textos.probador.boton}
        </BotonWhatsApp>
      </Puntos>
      <GuiaTallas guia={textos.guiaTallas} />
      <Preguntas intro={textos.preguntas.intro} preguntas={textos.preguntas.lista} />
      <Contacto titulo="La boutique" negocio={negocio} semana={negocio.semana} mensaje={textos.consulta} />

      <VentanasTienda tienda={tienda} negocio={negocio} imagen={imagen} tallaInicial={filtros.valores.talla} conGuia />
    </DemoLayout>
  );
}
