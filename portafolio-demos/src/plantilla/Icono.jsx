// Íconos propios y sencillos. Son decorativos: el texto accesible va en el botón.
const trazos = {
  buscar: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z M16 16l5 5',
  bolsa: 'M5 8h14l-1 12H6L5 8Z M9 10V7a3 3 0 0 1 6 0v3',
  chat: 'M4 20l1.5-4A8 8 0 1 1 8 18.5L4 20Z M9 11h6 M9 14h4',
  telefono: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z',
  mapa: 'M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  calendario: 'M5 6h14v14H5Z M5 10h14 M9 3v5 M15 3v5',
  carta: 'M6 4h12v16H6Z M9 8h6 M9 12h6 M9 16h3',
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
