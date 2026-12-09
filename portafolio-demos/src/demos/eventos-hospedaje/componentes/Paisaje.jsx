// Dibujo propio: el valle al atardecer. El cielo es el fondo de la portada (ver tema.css).
// Lo importante va abajo y al centro, para que se vea en cualquier ancho.
// Con movimiento, cae la tarde: el sol baja y se encienden las ventanas y los focos (ver tema.css).
// Sin movimiento, el valle ya está encendido.
const luces = [
  [140, 214], [196, 190], [252, 236], [330, 206], [398, 240], [468, 196], [500, 232], [690, 214], [726, 242],
];

export default function Paisaje({ descripcion }) {
  return (
    <svg viewBox="0 0 800 260" preserveAspectRatio="xMidYMax slice" role="img" aria-label={descripcion} className="block size-full">
      <circle className="sol-valle" cx="318" cy="152" r="44" fill="var(--color-sol)" />
      <path d="M0 190 110 118 190 164 300 214 392 92 520 196 640 128 800 200V260H0Z" fill="var(--color-monte-lejos)" />
      <path d="M368 120 392 92 421 116 405 114 392 126 381 114Z" fill="var(--color-sol)" />
      <path d="M0 206Q150 142 330 204T640 190Q730 176 800 192V260H0Z" fill="var(--color-monte-medio)" />
      <path d="M0 238Q220 190 430 228T800 220V260H0Z" fill="var(--color-pie)" />
      {/* Casona con las ventanas encendidas */}
      <g transform="translate(524 160)">
        <path d="M-12 30 62-4 136 30Z" fill="var(--color-cielo-alto)" />
        <rect y="28" width="124" height="52" fill="var(--color-pie)" />
        {[12, 50, 88].map((x, i) => (
          <path key={x} className="ventana" style={{ '--i': i }} d={`M${x} 70V52a12 12 0 0 1 24 0v18Z`} fill="var(--color-acento)" />
        ))}
      </g>
      <rect y="250" width="800" height="10" fill="var(--color-pie)" />
      {luces.map(([x, y], i) => (
        <g key={`${x}-${y}`} className="foco" style={{ '--i': i }} fill="var(--color-acento)">
          <circle cx={x} cy={y} r="7" opacity="0.25" />
          <circle cx={x} cy={y} r="2.5" />
        </g>
      ))}
    </svg>
  );
}
