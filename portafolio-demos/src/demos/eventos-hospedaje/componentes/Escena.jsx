// Dibujos propios de los espacios. Todos comparten cielo y suelo.
const bombillos = [40, 100, 160, 220, 280, 340];

const escenas = {
  jardin: (
    <>
      <path d="M0 62Q100 130 200 62T400 62" fill="none" stroke="var(--color-pie)" strokeWidth="3" />
      {bombillos.map((x) => (
        <circle key={x} cx={x} cy={x % 200 === 100 ? 96 : 84} r="8" fill="var(--color-acento)" />
      ))}
      <path d="M40 232h130M105 232v46M230 232h130M295 232v46" stroke="var(--color-campo)" strokeWidth="10" strokeLinecap="round" />
      <path d="M92 232v-24h14v24M118 232v-16h14v16M282 232v-22h14v22" fill="var(--color-sol)" />
    </>
  ),
  salon: (
    <>
      <path d="M30 300V100L200 30 370 100V300Z" fill="var(--color-pie)" />
      {[72, 168, 264].map((x) => (
        <path key={x} d={`M${x} 262V158a32 32 0 0 1 64 0v104Z`} fill="var(--color-acento)" />
      ))}
      <path d="M104 126V262M200 126V262M296 126V262" stroke="var(--color-pie)" strokeWidth="4" />
    </>
  ),
  fogata: (
    <>
      <circle cx="200" cy="220" r="92" fill="var(--color-acento)" opacity="0.3" />
      <path d="M200 120q54 56 38 104-8 28-38 28t-38-28q-8-30 18-52 0 22 16 28-12-38 4-80Z" fill="var(--color-acento)" />
      <path d="M200 196q24 26 14 44-14 18-28 0-8-18 14-44Z" fill="var(--color-sol)" />
      <path d="M140 272l120-24M140 248l120 24" stroke="var(--color-pie)" strokeWidth="14" strokeLinecap="round" />
    </>
  ),
  cabana: (
    <>
      <path d="M88 160 200 70 312 160Z" fill="var(--color-pie)" />
      <rect x="112" y="156" width="176" height="104" fill="var(--color-monte-medio)" />
      <rect x="140" y="184" width="46" height="40" fill="var(--color-acento)" />
      <rect x="220" y="188" width="38" height="72" fill="var(--color-pie)" />
      <ellipse cx="200" cy="282" rx="150" ry="16" fill="var(--color-cielo-medio)" />
    </>
  ),
  lago: (
    <>
      <circle cx="290" cy="96" r="30" fill="var(--color-sol)" />
      <path d="M0 200 90 118 160 180 250 100 400 206Z" fill="var(--color-monte-medio)" />
      <rect y="206" width="400" height="94" fill="var(--color-cielo-medio)" />
      <path d="M60 232h96M250 252h90M130 276h120" stroke="var(--color-sol)" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  desayuno: (
    <>
      <rect y="210" width="400" height="90" fill="var(--color-monte-medio)" />
      <ellipse cx="160" cy="222" rx="92" ry="22" fill="var(--color-campo)" />
      <path d="M118 220q40-48 86 0Z" fill="var(--color-acento)" />
      <path d="M270 160h56v44a28 28 0 0 1-56 0ZM326 172q26 2 20 22-6 12-22 6" fill="var(--color-campo)" stroke="var(--color-campo)" strokeWidth="6" />
      <path d="M286 146q-10-16 2-30M308 146q-10-16 2-30" fill="none" stroke="var(--color-campo)" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
};

export default function Escena({ tipo, className = '' }) {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
      <rect width="400" height="300" fill="var(--color-monte-lejos)" />
      <rect y="250" width="400" height="50" fill="var(--color-pie)" opacity="0.5" />
      {escenas[tipo]}
    </svg>
  );
}
