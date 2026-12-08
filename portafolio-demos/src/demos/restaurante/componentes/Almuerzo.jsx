import Formulario from '../../../plantilla/Formulario';
import Seccion from '../../../plantilla/Seccion';
import { useFormulario } from '../../../plantilla/utils/useFormulario';
import { camposAlmuerzo, precioAlmuerzo } from '../datos';
import Plato from './Plato';

// El protagonista: el plato cambia en pantalla mientras se elige.
export default function Almuerzo({ titulo, intro, altPlato, boton, saludo, cierre, nota }) {
  const formulario = useFormulario(camposAlmuerzo);

  return (
    <Seccion id="almuerzo" titulo={titulo} intro={intro} tono="superficie">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-start md:gap-8">
        {/* En escritorio el plato acompaña mientras se eligen las opciones. */}
        <div className="rounded-tarjeta bg-acento p-3 md:sticky md:top-24">
          <div className="mx-auto max-w-md">
            <Plato valores={formulario.valores} descripcion={altPlato} />
          </div>
        </div>
        <Formulario
          formulario={formulario}
          prefijo="almuerzo"
          precio={precioAlmuerzo}
          saludo={saludo}
          cierre={cierre}
          boton={boton}
          nota={nota}
          className="text-left"
        />
      </div>
    </Seccion>
  );
}
