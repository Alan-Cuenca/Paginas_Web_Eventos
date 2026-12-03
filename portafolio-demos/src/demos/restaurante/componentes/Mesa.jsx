// Dibujo propio: una mesa servida, vista desde arriba.
export default function Mesa({ descripcion }) {
  return (
    <svg viewBox="0 0 400 340" role="img" aria-label={descripcion} className="h-auto w-full">
      <circle cx="200" cy="170" r="164" fill="var(--color-mantel)" />
      <circle cx="200" cy="170" r="150" fill="none" stroke="var(--color-acento)" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
      {/* Plato principal */}
      <circle cx="190" cy="180" r="92" fill="var(--color-campo)" />
      <circle cx="190" cy="180" r="70" fill="none" stroke="var(--color-superficie)" strokeWidth="5" />
      <path d="M140 190q4-52 52-48 24 20 6 48-26 26-58 0Z" fill="var(--color-acento)" />
      <path d="M196 148q38-6 46 26-4 30-36 30-26-24-10-56Z" fill="var(--color-paprika)" />
      <path d="M160 214q28-20 60-2-26 30-60 2Z" fill="var(--color-hoja)" />
      <circle cx="172" cy="168" r="7" fill="var(--color-hoja)" />
      <circle cx="218" cy="170" r="6" fill="var(--color-campo)" />
      {/* Taza de café */}
      <circle cx="308" cy="104" r="40" fill="var(--color-campo)" />
      <circle cx="308" cy="104" r="26" fill="var(--color-cafe)" />
      <path d="M346 92q22 4 16 22-6 12-20 6" fill="none" stroke="var(--color-campo)" strokeWidth="9" />
      {/* Cubiertos */}
      <g stroke="var(--color-campo)" strokeWidth="7" strokeLinecap="round" fill="none">
        <path d="M66 130v108M54 112v22q12 16 24 0v-22M66 112v18" />
        <path d="M312 196v64" />
      </g>
      <ellipse cx="312" cy="180" rx="14" ry="22" fill="var(--color-campo)" />
    </svg>
  );
}
