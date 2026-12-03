import Formulario from '../../../plantilla/Formulario';
import Seccion from '../../../plantilla/Seccion';
import { useFormulario } from '../../../plantilla/utils/useFormulario';
import { camposReserva } from '../datos';

export default function Reserva({ titulo, intro, ...textos }) {
  const formulario = useFormulario(camposReserva);

  return (
    <Seccion id="reserva" titulo={titulo} intro={intro} tono="accion" centrado>
      <Formulario formulario={formulario} prefijo="reserva" className="mx-auto max-w-xl text-left" {...textos} />
    </Seccion>
  );
}
