import '@fontsource/young-serif/latin-400.css';
import Contacto from '../../plantilla/Contacto';
import DemoLayout from '../../plantilla/DemoLayout';
import { EstadoHorario } from '../../plantilla/Horarios';
import Portada from '../../plantilla/Portada';
import Preguntas from '../../plantilla/Preguntas';
import Carta from './componentes/Carta';
import Mesa from './componentes/Mesa';
import Reserva from './componentes/Reserva';
import { negocio } from './datos';
import * as textos from './textos';
import './tema.css';

export default function Restaurante() {
  return (
    <DemoLayout
      tema="restaurante"
      forma="oscura"
      negocio={negocio}
      pagina={textos.pagina}
      enlaces={textos.enlaces}
      columnasPie={textos.columnasPie}
      mensajeWhatsApp={textos.consulta}
      barra={textos.barra}
    >
      <Portada
        forma="dividida"
        tono="oscuro"
        {...textos.portada}
        antes={<EstadoHorario semana={negocio.semana} className="mb-4" />}
        visual={
          <div className="mx-auto w-full max-w-md">
            <Mesa descripcion={textos.portada.altDibujo} />
          </div>
        }
      />
      <Carta {...textos.carta} />
      <Reserva {...textos.reserva} />
      <Preguntas intro={textos.preguntas.intro} preguntas={textos.preguntas.lista} tono="fondo" />
      <Contacto id="llegar" titulo={textos.llegar.titulo} tono="superficie" negocio={negocio} semana={negocio.semana} mensaje={textos.consulta} llamar />
    </DemoLayout>
  );
}
