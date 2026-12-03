import '@fontsource/shrikhand/latin-400.css';
import BotonWhatsApp from '../../plantilla/BotonWhatsApp';
import Catalogo from '../../plantilla/Catalogo';
import Contacto from '../../plantilla/Contacto';
import DemoLayout from '../../plantilla/DemoLayout';
import Horarios from '../../plantilla/Horarios';
import Portada from '../../plantilla/Portada';
import Preguntas from '../../plantilla/Preguntas';
import Puntos from '../../plantilla/Puntos';
import Tarjeta from '../../plantilla/Tarjeta';
import { formatoPrecio } from '../../plantilla/utils/formato';
import { useFiltros } from '../../plantilla/utils/useFiltros';
import Armador from './componentes/Armador';
import Dulce from './componentes/Dulce';
import Horneadas from './componentes/Horneadas';
import { filtros as definiciones, negocio, productos } from './datos';
import * as textos from './textos';
import './tema.css';

const pedido = (p) =>
  `Hola ${negocio.nombre}, quiero pedir: ${p.nombre} (${p.unidad.toLowerCase()}), ${formatoPrecio(p.precio)}. ¿Hay disponible?`;

export default function Pasteleria() {
  const filtros = useFiltros(definiciones, productos);

  return (
    <DemoLayout
      tema="pasteleria"
      forma="pildora"
      negocio={negocio}
      pagina={textos.pagina}
      enlaces={textos.enlaces}
      columnasPie={textos.columnasPie}
      mensajeWhatsApp={textos.consulta}
    >
      <Portada forma="centrada" {...textos.portada} visual={<Armador {...textos.armador} />} />
      <Catalogo
        id="vitrina"
        titulo={textos.vitrina.titulo}
        intro={textos.vitrina.intro}
        filtros={filtros}
        claseRejilla="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4"
        renderItem={(p) => (
          <Tarjeta
            variante="fila"
            item={p}
            media={<Dulce producto={p} />}
            accion={
              <BotonWhatsApp mensaje={pedido(p)} etiqueta={`Pedir ${p.nombre} por WhatsApp`}>
                {textos.vitrina.boton}
              </BotonWhatsApp>
            }
          />
        )}
      />
      <Puntos id="tiempos" tono="acento" {...textos.tiempos} />
      <Horarios titulo={textos.horarios.titulo} semana={negocio.semana}>
        <Horneadas titulo={textos.horarios.horneadasTitulo} horneadas={textos.horarios.horneadas} nota={textos.horarios.nota} />
      </Horarios>
      <Preguntas intro={textos.preguntas.intro} preguntas={textos.preguntas.lista} />
      <Contacto negocio={negocio} mensaje={textos.consulta} llamar />
    </DemoLayout>
  );
}
