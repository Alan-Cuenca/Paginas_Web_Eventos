import { rutaFoto } from '../../../plantilla/utils/fotos';
import Prenda from './Prenda';

// La foto de una prenda en la colección. Con mouse, al apuntarla aparece la prenda
// en su percha; en el celular esa vista está dentro de la ventana de la prenda.
export default function FotoColeccion({ prenda }) {
  const dosVistas = rutaFoto('ropa', prenda.id) && rutaFoto('ropa', `${prenda.id}-percha`);

  return (
    <div className="relative">
      <Prenda prenda={prenda} className={dosVistas ? 'foto-puesta' : ''} />
      {dosVistas && (
        <span aria-hidden="true" className="al-apuntar absolute inset-0 bg-superficie py-3">
          <Prenda prenda={prenda} vista="percha" decorativa className="h-full" />
        </span>
      )}
    </div>
  );
}
