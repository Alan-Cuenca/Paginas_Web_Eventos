import { rutaFoto } from '../../../plantilla/utils/fotos';
import { altEjemplo } from '../../../plantilla/utils/texto';

// Dibujos propios en SVG que sirven de imagen mientras no haya fotos.
// "relleno" toma el color del producto; "claro" va en crema.
const dibujos = {
  torta: {
    claro: 'M22 62 H98 V90 Q98 96 92 96 H28 Q22 96 22 90 Z',
    relleno: 'M22 62 Q22 46 38 46 H82 Q98 46 98 62 V68 Q89 82 80 68 Q70 82 60 68 Q50 82 41 68 Q32 82 22 68 Z',
    linea: 'M24 84 H96 M60 46 V32 M60 32 q-6 -8 0 -16 q6 8 0 16',
  },
  pie: {
    claro: 'M16 66 H104 L92 92 H28 Z',
    relleno: 'M20 66 Q60 30 100 66 Z',
    linea: 'M40 70 L45 90 M60 70 V90 M80 70 L75 90 M48 54 h0 M66 50 h0 M60 60 h0',
  },
  cupcake: {
    claro: 'M34 62 H86 L78 98 H42 Z',
    relleno: 'M30 62 Q24 48 40 44 Q38 30 56 30 Q60 18 70 30 Q84 30 80 44 Q96 48 90 62 Z',
    linea: 'M48 68 L51 94 M60 68 V94 M72 68 L69 94 M44 52 Q60 58 76 50',
  },
  galleta: {
    claro: 'M60 22 a38 38 0 1 0 0.1 0 Z',
    relleno: 'M72 36 a26 26 0 1 0 16 38 a22 22 0 0 1 -16 -38 Z',
    linea: 'M42 44 h0 M38 70 h0 M58 82 h0 M54 56 h0',
  },
  alfajor: {
    claro: 'M22 54 H98 V74 H22 Z',
    relleno: 'M22 56 Q22 34 60 34 Q98 34 98 56 Z M22 72 H98 Q98 92 60 92 Q22 92 22 72 Z',
    linea: 'M30 64 h0 M46 66 h0 M62 62 h0 M78 66 h0 M90 63 h0',
  },
  rollo: {
    claro: 'M60 24 a36 36 0 1 0 0.1 0 Z',
    relleno: 'M60 32 a28 28 0 1 0 0.1 0 Z',
    linea: 'M60 60 q8 -2 6 6 q-4 10 -14 4 q-10 -10 2 -20 q16 -10 26 8 q6 20 -14 28',
  },
};

export default function Dulce({ producto, className = '' }) {
  const foto = rutaFoto('pasteleria', producto.id);
  if (foto) {
    return <img src={foto} alt={altEjemplo(producto.nombre)} width="720" height="720" loading="lazy" className={`aspect-square object-cover ${className}`} />;
  }

  const forma = dibujos[producto.dibujo] ?? dibujos.torta;

  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={`aspect-square w-full bg-acento ${className}`}>
      <ellipse cx="60" cy="102" rx="44" ry="5" fill="var(--color-tinta)" opacity="0.15" />
      <g stroke="var(--color-tinta)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <path d={forma.claro} fill="var(--color-crema)" />
        <path d={forma.relleno} fill={producto.hex} />
        <path d={forma.linea} fill="none" />
      </g>
    </svg>
  );
}
