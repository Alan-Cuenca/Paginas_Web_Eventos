import Formulario from '../../../plantilla/Formulario';
import { useFormulario } from '../../../plantilla/utils/useFormulario';
import { camposPastel, pastelElegido, precioPastel } from '../datos';
import Dedicatoria from './Dedicatoria';
import Pastel from './Pastel';

// El protagonista de la portada: el pastel cambia en pantalla mientras se elige.
export default function Armador({ sinDedicatoria, ...textos }) {
  const formulario = useFormulario(camposPastel);
  const { tamano, sabor, cobertura } = pastelElegido(formulario.valores);
  const escrita = formulario.valores.dedicatoria.trim();

  return (
    <div id="arma" className="caja mt-6 grid scroll-mt-(--alto-encabezado) grid-cols-1 gap-4 md:mt-10 md:grid-cols-2 md:items-start md:gap-8">
      {/* En escritorio el dibujo acompaña mientras se eligen las opciones. */}
      <div className="rounded-tarjeta bg-acento p-4 text-center md:sticky md:top-24">
        <div className="mx-auto max-w-72 md:max-w-96">
          <Pastel pisos={tamano.pisos} sabor={sabor} cobertura={cobertura} />
        </div>
        {/* El ejemplo se escribe despacio al llegar; lo que teclea la persona, al instante. */}
        <p
          className={`mt-2 min-h-12 rounded-tarjeta bg-campo px-4 py-3 font-display break-words text-tinta ${escrita ? '' : 'dedicatoria-ejemplo'}`}
        >
          <Dedicatoria key={escrita ? 'propia' : 'ejemplo'} texto={escrita || sinDedicatoria} />
        </p>
      </div>

      <Formulario formulario={formulario} prefijo="pastel" precio={precioPastel} className="text-left" {...textos} />
    </div>
  );
}
