import { rutaFoto } from '../../../plantilla/utils/fotos';
import { altEjemplo } from '../../../plantilla/utils/texto';

const hilos = ['M-24 60q-14-16 0-32t0-28', 'M0 60q14-18 0-34t0-26', 'M24 60q-12-14 0-30t0-26'];

// Dibujo de la cazuela mientras falte la foto.
function Dibujo() {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className="size-full">
      <rect width="400" height="400" fill="var(--color-mantel)" />
      <ellipse cx="200" cy="330" rx="130" ry="18" fill="#2a1d17" opacity=".15" />
      <path d="M70 210h260q-8 100-70 112h-120q-62-12-70-112Z" fill="var(--color-barro)" />
      <ellipse cx="200" cy="210" rx="130" ry="26" fill="#a94d29" />
      <ellipse cx="200" cy="208" rx="112" ry="19" fill="#f0c75a" />
      <rect x="40" y="198" width="34" height="14" rx="7" fill="var(--color-barro)" />
      <rect x="326" y="198" width="34" height="14" rx="7" fill="var(--color-barro)" />
    </svg>
  );
}

// Protagonista de la portada: la cazuela, con tres hilos de vapor que suben una sola vez.
export default function Cazuela({ descripcion }) {
  const foto = rutaFoto('restaurante', 'cazuela');

  return (
    <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-tarjeta bg-superficie md:max-w-none">
      {foto ? (
        <img src={foto} alt={altEjemplo(descripcion)} width="960" height="960" fetchPriority="high" className="size-full object-cover" />
      ) : (
        <div role="img" aria-label={descripcion} className="size-full">
          <Dibujo />
        </div>
      )}
      <svg viewBox="-60 0 120 70" aria-hidden="true" className="absolute top-[10%] left-1/2 w-1/4 -translate-x-1/2">
        {hilos.map((d, i) => (
          <path
            key={d}
            className="vapor"
            d={d}
            style={{ '--i': i }}
            fill="none"
            stroke="#ffffff"
            strokeWidth="5"
            strokeLinecap="round"
          />
        ))}
      </svg>
    </div>
  );
}
