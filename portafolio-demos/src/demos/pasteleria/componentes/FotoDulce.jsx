import { useState } from 'react';
import { rutaFoto } from '../../../plantilla/utils/fotos';
import Dulce from './Dulce';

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
  // Corto, para tapar poca foto en las tarjetas angostas del celular.
  const accion = abierta ? 'Entero' : 'Por dentro';

  return (
    <div className="foto-dulce relative overflow-hidden" data-dentro={abierta && lista}>
      <img src={entera} alt={producto.nombre} loading="lazy" {...medidas} />
      <span className="corte absolute inset-0 overflow-hidden" aria-hidden={!abierta}>
        {pedida && <img src={dentro} alt={`${producto.nombre}, por dentro`} onLoad={() => setLista(true)} {...medidas} />}
      </span>
      <button
        type="button"
        aria-label={`Ver ${accion.toLowerCase()}: ${producto.nombre}`}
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
        <span className="rounded-full bg-campo px-3 py-1.5 text-sm font-bold text-tinta">{accion}</span>
      </button>
    </div>
  );
}
