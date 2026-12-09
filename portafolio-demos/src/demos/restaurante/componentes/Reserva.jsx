import Formulario from '../../../plantilla/Formulario';
import Seccion from '../../../plantilla/Seccion';
import { useFormulario } from '../../../plantilla/utils/useFormulario';
import { camposReserva, sillasDe } from '../datos';
import MesaReserva from './MesaReserva';

export default function Reserva({ titulo, intro, altMesa, ...textos }) {
  const formulario = useFormulario(camposReserva);
  const personas = sillasDe(formulario.valores);
  const terraza = formulario.valores.zona === 'terraza';
  const descripcion = altMesa(personas, terraza ? 'la terraza' : 'el salón');

  return (
    <Seccion id="reserva" titulo={titulo} intro={intro} tono="accion" centrado>
      <div className="grid grid-cols-1 gap-4 text-left md:grid-cols-2 md:items-start md:gap-8">
        <div className="rounded-tarjeta bg-campo p-3 text-tinta md:sticky md:top-24">
          <div className="mx-auto max-w-md">
            <MesaReserva personas={personas} zona={formulario.valores.zona} descripcion={descripcion} />
          </div>
          <p aria-live="polite" className="mt-2 text-center font-semibold">
            {personas} {personas === 1 ? 'persona' : 'personas'} · {terraza ? 'Terraza' : 'Salón'}
          </p>
        </div>
        <Formulario formulario={formulario} prefijo="reserva" {...textos} />
      </div>
    </Seccion>
  );
}
