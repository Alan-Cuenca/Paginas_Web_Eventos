import { dibujosPortada } from '../datos';
import { rutaFoto } from '../utils/fotos';
import Ilustracion from './Ilustracion';

// Foto de campaña o, mientras no exista, cuatro dibujos de la colección.
export default function VisualPortada({ alt, altDibujos }) {
  const foto = rutaFoto('portada');

  if (foto) {
    return (
      <img src={foto} alt={alt} width="1200" height="1500" fetchPriority="high" className="aspect-4/5 w-full rounded-tarjeta object-cover" />
    );
  }
  return (
    <div className="grid grid-cols-2 gap-4" role="img" aria-label={altDibujos}>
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
  );
}
