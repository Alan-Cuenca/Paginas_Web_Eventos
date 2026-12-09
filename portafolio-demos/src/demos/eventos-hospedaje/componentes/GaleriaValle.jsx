import { useId, useState } from 'react';
import Seccion from '../../../plantilla/Seccion';
import Escena from './Escena';
import { rutaFoto } from '../../../plantilla/utils/fotos';
import { altEjemplo } from '../../../plantilla/utils/texto';

// Luciérnagas del lugar abierto, en porcentajes del panel (x, y).
const luciernagas = [
  [14, 22], [32, 12], [58, 26], [76, 14], [88, 34], [44, 38], [66, 8],
];

// Galería del valle de noche: los lugares están en penumbra y, al tocar uno, se abre y se
// encienden sus luces. En celular se apilan; desde 768 px se ponen uno al lado del otro.
// Cada ítem de datos.js: { id, titulo, detalle, dato, dibujo } y, si hay foto propia,
// foto: { src, ancho, alto, alt }. Si no la trae pero existe public/eventos-hospedaje/fotos/<id>.webp
// (960 × 720), se usa esa; sin foto, queda el dibujo.
export default function GaleriaValle({ id = 'galeria', titulo, intro, items }) {
  const [abierto, setAbierto] = useState(items[0].id);
  const base = useId();

  return (
    <Seccion id={id} titulo={titulo} intro={intro}>
      <ul className="valle-lista">
        {items.map((item, i) => {
          const esAbierto = item.id === abierto;
          const idDetalle = `${base}-${item.id}`;
          const numero = String(i + 1).padStart(2, '0');
          const archivo = rutaFoto('eventos-hospedaje', item.id);
          const foto = item.foto ?? (archivo && { src: archivo, ancho: 960, alto: 720, alt: `${item.titulo}: ${item.detalle}` });
          return (
            <li key={item.id} className="valle-lugar" data-abierto={esAbierto || undefined}>
              {foto ? (
                <img
                  src={foto.src}
                  width={foto.ancho}
                  height={foto.alto}
                  alt={altEjemplo(foto.alt)}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 size-full object-cover"
                />
              ) : (
                <Escena tipo={item.dibujo} className="absolute inset-0 size-full" />
              )}
              <span className="valle-noche" aria-hidden="true" />
              {esAbierto && (
                <span aria-hidden="true">
                  {luciernagas.map(([x, y], n) => (
                    <span key={n} className="valle-luciernaga" style={{ left: `${x}%`, top: `${y}%`, '--i': n }} />
                  ))}
                </span>
              )}
              <button
                type="button"
                aria-expanded={esAbierto}
                aria-controls={idDetalle}
                onClick={() => setAbierto(item.id)}
                className="valle-boton"
              >
                <span className="valle-rotulo">
                  <span className="font-display text-acento" aria-hidden="true">
                    {numero}
                  </span>{' '}
                  {item.titulo}
                </span>
              </button>
              <div id={idDetalle} hidden={!esAbierto} className="valle-detalle">
                <p className="text-sm font-bold text-acento">{item.dato}</p>
                <h3 className="mt-1 font-display text-2xl leading-tight font-titulo text-balance md:text-4xl">{item.titulo}</h3>
                <p className="mt-2 max-w-prose text-white/90">{item.detalle}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Seccion>
  );
}
