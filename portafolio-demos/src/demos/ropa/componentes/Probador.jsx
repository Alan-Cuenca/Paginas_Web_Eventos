import { useState } from 'react';
import Opcion from '../../../plantilla/Opcion';
import { rutaFoto } from '../../../plantilla/utils/fotos';
import Prenda from './Prenda';

const vistas = [
  { id: 'puesta', nombre: 'Puesta' },
  { id: 'percha', nombre: 'En la percha' },
];

// La imagen dentro de la ventana de una prenda, detrás de la cortina del probador.
export default function Probador({ prenda, color }) {
  const [vista, setVista] = useState('puesta');
  const dosVistas = rutaFoto('ropa', prenda.id) && rutaFoto('ropa', `${prenda.id}-percha`);

  return (
    <div>
      <div className="relative mx-auto flex aspect-3/4 max-h-[46dvh] max-w-full justify-center overflow-hidden md:max-h-[62dvh]">
        <Prenda prenda={prenda} color={color} vista={vista} inmediata className={`imagen-prenda h-full ${vista === 'percha' ? 'py-3' : ''}`} />
        {/* La clave hace que la cortina se vuelva a abrir al cambiar de vista. */}
        <span key={`izquierda-${vista}`} aria-hidden="true" className="cortina cortina-izquierda" />
        <span key={`derecha-${vista}`} aria-hidden="true" className="cortina cortina-derecha" />
      </div>
      {dosVistas && (
        <fieldset className="bg-fondo pt-2">
          <legend className="sr-only">Cómo ver la prenda</legend>
          <div className="flex justify-center gap-2">
            {vistas.map((v) => (
              <Opcion key={v.id} name="vista-prenda" value={v.id} checked={vista === v.id} onChange={() => setVista(v.id)}>
                {v.nombre}
              </Opcion>
            ))}
          </div>
        </fieldset>
      )}
    </div>
  );
}
