import Accion from './Accion';
import BotonWhatsApp from './BotonWhatsApp';
import { EstadoHorario, TablaHorarios } from './Horarios';
import Mapa from './Mapa';
import Seccion from './Seccion';

// Datos de contacto, horario y mapa. Con "semana" muestra la tabla por días.
export default function Contacto({ id = 'contacto', titulo = 'Contacto', intro, tono, centrado, negocio, mensaje, semana, llamar }) {
  const horario = semana ? (
    <div className="mt-1 space-y-2">
      <EstadoHorario semana={semana} />
      <TablaHorarios semana={semana} />
    </div>
  ) : (
    negocio.horario
  );
  const datos = [
    { titulo: 'Dirección', valor: negocio.direccion },
    { titulo: 'Horario', valor: horario },
    { titulo: 'Correo', valor: negocio.correo },
  ];

  return (
    <Seccion id={id} titulo={titulo} intro={intro} tono={tono} centrado={centrado}>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <dl className="space-y-4">
            {datos.map((d) => (
              <div key={d.titulo}>
                <dt className="font-bold">{d.titulo}</dt>
                <dd className="break-words">{d.valor}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <BotonWhatsApp mensaje={mensaje}>Escríbenos por WhatsApp</BotonWhatsApp>
            {llamar && <Accion accion={{ texto: 'Llamar', llamar: true, estilo: 'borde' }} />}
          </div>
        </div>
        <Mapa busqueda={negocio.mapaBusqueda} ejemplo={Boolean(negocio.aviso)} />
      </div>
    </Seccion>
  );
}
