import '@fontsource/alfa-slab-one/latin-400.css';
import Contacto from '../../plantilla/Contacto';
import DemoLayout from '../../plantilla/DemoLayout';
import { EstadoHorario } from '../../plantilla/Horarios';
import Portada from '../../plantilla/Portada';
import Preguntas from '../../plantilla/Preguntas';
import Almuerzo from './componentes/Almuerzo';
import Carta from './componentes/Carta';
import Cazuela from './componentes/Cazuela';
import Lugar from './componentes/Lugar';
import Platos from './componentes/Platos';
import Reserva from './componentes/Reserva';
import Titulo from './componentes/Titulo';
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
        {...textos.portada}
        titulo={<Titulo texto={textos.portada.titulo} />}
        antes={<EstadoHorario semana={negocio.semana} className="mb-4" />}
        visual={<Cazuela descripcion={textos.portada.altFoto} />}
      />
      <Almuerzo {...textos.almuerzo} />
      <Platos {...textos.cocina} vegetariano={textos.carta.vegetariano} />
      <Carta {...textos.carta} />
      <Lugar {...textos.lugar} />
      <Reserva {...textos.reserva} />
      <Preguntas intro={textos.preguntas.intro} preguntas={textos.preguntas.lista} tono="fondo" />
      <Contacto id="llegar" titulo={textos.llegar.titulo} tono="superficie" negocio={negocio} semana={negocio.semana} mensaje={textos.consulta} llamar />
    </DemoLayout>
  );
}
