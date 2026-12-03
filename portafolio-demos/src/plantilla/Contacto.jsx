import BotonWhatsApp from './BotonWhatsApp';
import Mapa from './Mapa';

export default function Contacto({ negocio, mensaje, titulo = 'Contacto' }) {
  const datos = [
    { titulo: 'Dirección', valor: negocio.direccion },
    { titulo: 'Horario', valor: negocio.horario },
    { titulo: 'Correo', valor: negocio.correo },
  ];

  return (
    <section id="contacto" aria-labelledby="titulo-contacto" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20">
      <h2 id="titulo-contacto" className="titulo-seccion">
        {titulo}
      </h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div>
          <dl className="space-y-4">
            {datos.map((d) => (
              <div key={d.titulo}>
                <dt className="font-bold">{d.titulo}</dt>
                <dd className="break-words text-tinta-suave">{d.valor}</dd>
              </div>
            ))}
          </dl>
          <BotonWhatsApp mensaje={mensaje} className="mt-6 sm:inline-flex">
            Escríbenos por WhatsApp
          </BotonWhatsApp>
        </div>
        <Mapa busqueda={negocio.mapaBusqueda} />
      </div>
    </section>
  );
}
