// Una barra con tantos discos por lado como el plan: el pase del día lleva uno, el mensual dos
// y el trimestral tres. Los discos se arman al llegar a la pantalla (ver tema.css).
const ALTOS = [52, 44, 36];

export default function Discos({ cantidad }) {
  return (
    <div aria-hidden="true" className="discos flex justify-center bg-pie py-4 text-acento">
      <svg viewBox="0 0 200 60" fill="currentColor" className="h-14 w-auto">
        <rect x="14" y="27" width="172" height="6" rx="3" />
        {ALTOS.slice(0, cantidad).map((alto, i) => (
          <g key={alto}>
            <rect className="disco" style={{ '--i': i }} x={58 - i * 11} y={30 - alto / 2} width="9" height={alto} rx="2" />
            <rect className="disco" style={{ '--i': i }} x={133 + i * 11} y={30 - alto / 2} width="9" height={alto} rx="2" />
          </g>
        ))}
      </svg>
    </div>
  );
}
