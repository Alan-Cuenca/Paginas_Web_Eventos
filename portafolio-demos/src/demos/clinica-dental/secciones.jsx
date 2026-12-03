import '@fontsource/lexend/latin-600.css';
import Accion from '../../plantilla/Accion';
import Avatar from '../../plantilla/Avatar';
import Catalogo from '../../plantilla/Catalogo';
import Contacto from '../../plantilla/Contacto';
import DemoLayout from '../../plantilla/DemoLayout';
import Formulario from '../../plantilla/Formulario';
import { EstadoHorario } from '../../plantilla/Horarios';
import Portada from '../../plantilla/Portada';
import Preguntas from '../../plantilla/Preguntas';
import Puntos from '../../plantilla/Puntos';
import Seccion from '../../plantilla/Seccion';
import Tarjeta from '../../plantilla/Tarjeta';
import { useFormulario } from '../../plantilla/utils/useFormulario';
import DibujoDental from './componentes/DibujoDental';
import { camposCita, equipo, negocio, servicios } from './datos';
import * as textos from './textos';
import './tema.css';

export default function ClinicaDental() {
  const cita = useFormulario(camposCita);
  const { titulo: tituloCita, ...formulario } = textos.cita;

  // Cada servicio lleva a la cita con el motivo ya elegido.
  function agendar(id) {
    cita.cambiar('motivo', id);
    document.getElementById('agendar').scrollIntoView();
    document.getElementById('cita-motivo').focus({ preventScroll: true });
  }

  return (
    <DemoLayout
      tema="clinica-dental"
      negocio={negocio}
      pagina={textos.pagina}
      enlaces={textos.enlaces}
      accion={textos.accion}
      columnasPie={textos.columnasPie}
      mensajeWhatsApp={textos.consulta}
      barra={textos.barra}
    >
      <Portada
        forma="lateral"
        tono="superficie"
        {...textos.portada}
        extra={<EstadoHorario semana={negocio.semana} className="mt-6" />}
        visual={
          <div id="agendar" className="scroll-mt-(--alto-encabezado) rounded-tarjeta bg-campo shadow-lg">
            <h2 className="px-4 pt-5 font-display text-2xl font-titulo md:px-6">{tituloCita}</h2>
            <Formulario formulario={cita} prefijo="cita" {...formulario} />
          </div>
        }
      />
      <Catalogo
        id="servicios"
        titulo={textos.servicios.titulo}
        intro={textos.servicios.intro}
        tono="fondo"
        items={servicios}
        claseRejilla="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
        renderItem={(s) => (
          <div className="flex w-full rounded-tarjeta border border-superficie shadow-sm">
            <Tarjeta
              variante="servicio"
              item={s}
              media={<DibujoDental tipo={s.dibujo} />}
              accion={
                <button
                  type="button"
                  onClick={() => agendar(s.id)}
                  aria-label={`${textos.servicios.boton}: ${s.nombre}`}
                  className="min-h-11 w-full cursor-pointer rounded-control border-2 border-accion font-bold text-accion hover:bg-superficie active:bg-superficie"
                >
                  {textos.servicios.boton}
                </button>
              }
            />
          </div>
        )}
      />
      <Puntos id="primera-visita" forma="linea" tono="superficie" {...textos.primeraVisita} />
      <Seccion id="equipo" titulo={textos.equipo.titulo} intro={textos.equipo.intro}>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {equipo.map((p) => (
            <li key={p.id} className="flex rounded-tarjeta border border-superficie">
              <Tarjeta variante="persona" item={p} media={<Avatar nombre={p.nombre} />} />
            </li>
          ))}
        </ul>
      </Seccion>
      <Seccion id="urgencias" titulo={textos.urgencia.titulo} intro={textos.urgencia.texto} tono="acento">
        <Accion accion={{ texto: textos.urgencia.boton, llamar: true }} className="max-w-xs" />
      </Seccion>
      <Preguntas intro={textos.preguntas.intro} preguntas={textos.preguntas.lista} />
      <Contacto negocio={negocio} semana={negocio.semana} mensaje={textos.consulta} llamar />
    </DemoLayout>
  );
}
