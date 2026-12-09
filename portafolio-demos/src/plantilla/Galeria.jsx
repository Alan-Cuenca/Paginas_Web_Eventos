import { useState } from 'react';
import Dialogo from './Dialogo';
import Seccion from './Seccion';

const formas = {
  // El primero ocupa más espacio.
  mosaico: {
    lista: 'grid auto-rows-[9rem] grid-cols-2 gap-2 md:auto-rows-[12rem] md:grid-cols-4 md:gap-4',
    item: 'first:col-span-2 first:row-span-2',
    caja: 'h-full',
  },
  carrusel: { lista: 'flex snap-x gap-4 overflow-x-auto p-1 pb-4', item: 'w-64 shrink-0 snap-start md:w-80', caja: 'aspect-4/3' },
};

// Galería con ampliación. Cada ítem: { id, titulo, arte }, donde "arte" es un dibujo propio.
export default function Galeria({ id = 'galeria', titulo = 'Galería', intro, tono, forma = 'mosaico', items }) {
  const [abierto, setAbierto] = useState(null);
  const estilo = formas[forma];

  return (
    <Seccion id={id} titulo={titulo} intro={intro} tono={tono}>
      <ul className={estilo.lista}>
        {items.map((item) => (
          <li key={item.id} className={estilo.item}>
            <button
              type="button"
              onClick={() => setAbierto(item)}
              aria-label={`Ampliar: ${item.titulo}`}
              className={`relative block w-full cursor-pointer overflow-hidden rounded-tarjeta ${estilo.caja}`}
            >
              <span className="absolute inset-0 [&>svg]:size-full">{item.arte}</span>
              <span className="absolute inset-x-0 bottom-0 bg-black/70 px-3 py-2 text-left text-sm font-semibold text-white">
                {item.titulo}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Dialogo abierto={abierto !== null} titulo={abierto?.titulo ?? ''} ancho="md:max-w-3xl" onCerrar={() => setAbierto(null)}>
        {abierto && (
          <>
            <div className="aspect-4/3 overflow-hidden rounded-tarjeta [&>svg]:size-full" role="img" aria-label={`Ilustración: ${abierto.titulo}`}>
              {abierto.arte}
            </div>
            <p className="mt-3 text-sm text-tinta-suave">Ilustración de muestra. En un sitio real aquí van las fotos del negocio.</p>
          </>
        )}
      </Dialogo>
    </Seccion>
  );
}
