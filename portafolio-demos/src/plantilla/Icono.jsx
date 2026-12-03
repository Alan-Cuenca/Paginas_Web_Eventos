// Íconos propios y sencillos. Son decorativos: el texto accesible va en el botón.
const trazos = {
  buscar: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z M16 16l5 5',
  bolsa: 'M5 8h14l-1 12H6L5 8Z M9 10V7a3 3 0 0 1 6 0v3',
  chat: 'M4 20l1.5-4A8 8 0 1 1 8 18.5L4 20Z M9 11h6 M9 14h4',
};

export default function Icono({ nombre, className = 'size-6' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={trazos[nombre]} />
    </svg>
  );
}
