import Enlace from '../plantilla/Enlace';
import { claseAccion } from '../plantilla/utils/clases';

export default function TarjetaDemo({ demo, boton }) {
  const { rubro, descripcion, ruta, Miniatura } = demo;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-tarjeta border border-tinta/15 bg-campo">
      <Miniatura />
      <div className="flex grow flex-col p-4">
        <h3 className="text-xl font-titulo">{rubro}</h3>
        <p className="mt-1 grow text-tinta-suave">{descripcion}</p>
        <Enlace a={ruta} aria-label={`${boton}: ${rubro}`} className={`mt-4 ${claseAccion('principal')}`}>
          {boton}
        </Enlace>
      </div>
    </article>
  );
}
