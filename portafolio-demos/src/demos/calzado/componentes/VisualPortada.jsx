import { dibujosPortada } from '../datos';
import { rutaFoto } from '../utils/fotos';
import Ilustracion from './Ilustracion';
import { altEjemplo } from '../../../plantilla/utils/texto';

// Foto de campaña o, mientras no exista, cuatro dibujos de la colección.
export default function VisualPortada({ alt, altDibujos }) {
  const foto = rutaFoto('portada');

  return (
    <div className="relative mr-3">
      <div aria-hidden="true" className="bloque absolute inset-0 translate-x-3 translate-y-3 rounded-tarjeta bg-acento" />
      {foto ? (
        <div className="relative overflow-hidden rounded-tarjeta">
          <img src={foto} alt={altEjemplo(alt)} width="1200" height="1500" fetchPriority="high" className="foto-portada aspect-4/5 w-full object-cover" />
        </div>
      ) : (
        <div className="relative grid grid-cols-2 gap-4 rounded-tarjeta bg-pie p-4" role="img" aria-label={altDibujos}>
          {dibujosPortada.map((d, i) => (
            <Ilustracion
              key={d.tipo}
              tipo={d.tipo}
              color={d.color}
              descripcion=""
              className={`aspect-square w-full rounded-tarjeta ${i % 2 ? 'translate-y-4' : ''}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
