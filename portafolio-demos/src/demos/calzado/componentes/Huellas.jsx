// Huellas de la marca. Son adorno: no dicen nada que no esté en el texto.
export function Huella({ className = '', style }) {
  return (
    <svg viewBox="0 0 24 40" aria-hidden="true" fill="currentColor" className={`huella ${className}`} style={style}>
      <path d="M12 1c6 0 9.5 6 9 13-.3 4.5-1.8 7.8-3 10H6c-1.2-2.2-2.7-5.5-3-10C2.5 7 6 1 12 1Z" />
      <path d="M6.5 27h11c.8 5.5-1 11-5.5 11s-6.3-5.5-5.5-11Z" />
    </svg>
  );
}

// Un rastro que avanza hacia la derecha, un pie arriba y otro abajo.
// "desde" ordena la aparición cuando hay varios rastros seguidos.
export default function Huellas({ cantidad = 6, desde = 0, className = '' }) {
  return (
    <span aria-hidden="true" className={`flex items-center gap-2 py-2 ${className}`}>
      {Array.from({ length: cantidad }, (_, i) => (
        <span key={i} className={i % 2 ? 'translate-y-2' : '-translate-y-2'}>
          <Huella className={`size-7 ${i % 2 ? 'rotate-104' : 'rotate-76'}`} style={{ '--i': desde + i }} />
        </span>
      ))}
    </span>
  );
}
