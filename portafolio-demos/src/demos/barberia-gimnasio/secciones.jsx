import '@fontsource/archivo-black/latin-400.css';
import Avatar from '../../plantilla/Avatar';
import Catalogo from '../../plantilla/Catalogo';
import Contacto from '../../plantilla/Contacto';
import DemoLayout from '../../plantilla/DemoLayout';
import Formulario from '../../plantilla/Formulario';
import Preguntas from '../../plantilla/Preguntas';
import Resenas from '../../plantilla/Resenas';
import Seccion from '../../plantilla/Seccion';
import Tarjeta from '../../plantilla/Tarjeta';
import { claseAccion } from '../../plantilla/utils/clases';
import { useFormulario } from '../../plantilla/utils/useFormulario';
import { useParametro } from '../../plantilla/utils/useParametro';
import Clases from './componentes/Clases';
import Discos from './componentes/Discos';
import Local from './componentes/Local';
import Mitades from './componentes/Mitades';
import Pizarra from './componentes/Pizarra';
import { areas, barberos, camposGimnasio, camposTurno, negocio, planes, semanaBarberia } from './datos';
import * as textos from './textos';
import './tema.css';

const idsArea = areas.map((a) => a.id);

function Reserva({ formulario, prefijo, titulo, ...resto }) {
  return (
    <Seccion id="reserva" titulo={titulo} tono="superficie">
      <Formulario formulario={formulario} prefijo={prefijo} className="max-w-xl" {...resto} />
    </Seccion>
  );
}

export default function BarberiaGimnasio() {
  const [area, setArea] = useParametro('area', idsArea, 'barberia');
  const turno = useFormulario(camposTurno);
  const inscripcion = useFormulario(camposGimnasio);

  function elegirPlan(id) {
    inscripcion.fijar({ tipo: 'inscripcion', plan: id });
    document.getElementById('reserva').scrollIntoView();
  }

  return (
    <DemoLayout
      tema="barberia-gimnasio"
      forma="oscura"
      negocio={negocio}
      pagina={textos.pagina}
      enlaces={textos.porArea[area].enlaces}
      columnasPie={textos.columnasPie}
      mensajeWhatsApp={textos.consulta}
      barra={textos.porArea[area].barra}
    >
      <Mitades {...textos.portada} area={area} onElegir={setArea} />

      {area === 'barberia' ? (
        <>
          <Pizarra {...textos.barberia.precios} />
          <Local area="barberia" {...textos.local.barberia} />
          <Seccion id="equipo" {...textos.barberia.equipo}>
            <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {barberos.map((b) => (
                <li key={b.id} className="flex">
                  <Tarjeta variante="persona" item={b} media={<Avatar nombre={b.nombre} />} />
                </li>
              ))}
            </ul>
          </Seccion>
          <Reserva formulario={turno} prefijo="turno" {...textos.barberia.reserva} />
        </>
      ) : (
        <>
          <Catalogo
            id="planes"
            titulo={textos.gimnasio.planes.titulo}
            intro={textos.gimnasio.planes.intro}
            items={planes}
            claseRejilla="grid grid-cols-1 gap-4 md:grid-cols-3"
            renderItem={(p) => (
              <Tarjeta
                variante="plan"
                item={p}
                media={<Discos cantidad={planes.indexOf(p) + 1} />}
                etiqueta={p.destacado && textos.gimnasio.planes.destacado}
                accion={
                  <button
                    type="button"
                    onClick={() => elegirPlan(p.id)}
                    aria-label={`${textos.gimnasio.planes.boton}: ${p.nombre}`}
                    className={`${claseAccion(p.destacado ? 'principal' : 'borde')} w-full cursor-pointer`}
                  >
                    {textos.gimnasio.planes.boton}
                  </button>
                }
              />
            )}
          />
          <Clases {...textos.gimnasio.clases} />
          <Local area="gimnasio" {...textos.local.gimnasio} />
          <Reserva formulario={inscripcion} prefijo="gimnasio" {...textos.gimnasio.reserva} />
        </>
      )}

      <Resenas resenas={textos.resenas} />
      <Preguntas intro={textos.preguntas.intro} preguntas={textos.preguntas.lista} />
      <Contacto negocio={negocio} semana={area === 'barberia' ? semanaBarberia : negocio.semana} mensaje={textos.consulta} llamar />
    </DemoLayout>
  );
}
