import { useState } from 'react';
import { rutaFoto } from '../../../plantilla/utils/fotos';
import Dulce from './Dulce';
import { altEjemplo } from '../../../plantilla/utils/texto';

const medidas = { width: 720, height: 720, className: 'aspect-square w-full object-cover' };

// La foto de un producto y, tras un corte, cómo es por dentro. Con mouse basta
// apuntar; en el celular o con teclado, tocar la foto. Sin las dos fotos, queda
// la foto sola o el dibujo.
export default function FotoDulce({ producto }) {
  const entera = rutaFoto('pasteleria', producto.id);
  const dentro = rutaFoto('pasteleria', `${producto.id}-dentro`);
  // La foto por dentro se pide recién cuando alguien se acerca a la tarjeta.
  const [pedida, setPedida] = useState(false);
  const [lista, setLista] = useState(false);
  const [encima, setEncima] = useState(false);
  // Lo elegido con un toque manda sobre lo que hace el mouse. null: sin elegir.
  const [eleccion, setEleccion] = useState(null);

  if (!entera || !dentro) return <Dulce producto={producto} />;

  const abierta = eleccion ?? encima;
  // Con el verbo: sin él, la etiqueta se lee como el nombre de la foto que se ve.
  const accion = abierta ? 'Ver entero' : 'Ver por dentro';

  return (
    <div className="foto-dulce relative overflow-hidden" data-dentro={abierta && lista}>
      <img src={entera} alt={altEjemplo(producto.nombre)} loading="lazy" {...medidas} />
      <span className="corte absolute inset-0 overflow-hidden" aria-hidden={!abierta}>
        {/* Esta capa existe desde el principio: si la foto carga al instante, igual hay de dónde animar. */}
        <span className="corte-foto block">
          {pedida && <img src={dentro} alt={altEjemplo(`${producto.nombre}, por dentro`)} onLoad={() => setLista(true)} {...medidas} />}
        </span>
      </span>
      <button
        type="button"
        aria-label={`${accion}: ${producto.nombre}`}
        onPointerEnter={(e) => {
          setPedida(true);
          if (e.pointerType === 'mouse') setEncima(true);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType !== 'mouse') return;
          setEncima(false);
          if (eleccion === false) setEleccion(null);
        }}
        onPointerDown={() => setPedida(true)}
        onFocus={() => setPedida(true)}
        onClick={() => {
          setPedida(true);
          setEleccion(!abierta);
        }}
        className="absolute inset-0 flex w-full cursor-pointer items-end justify-end rounded-t-tarjeta p-2 focus-visible:-outline-offset-4"
      >
        <span className="rounded-full bg-campo px-2.5 py-1 text-sm font-bold text-tinta">{accion}</span>
      </button>
    </div>
  );
}
