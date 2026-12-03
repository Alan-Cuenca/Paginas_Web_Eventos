// Retrato de muestra: iniciales sobre un círculo. No usa fotos de personas.
export default function Avatar({ nombre }) {
  const iniciales = nombre
    .replace(/^(Dra?\.|Od\.)\s+/, '')
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('');

  return (
    <span
      aria-hidden="true"
      className="flex size-16 shrink-0 items-center justify-center rounded-full bg-acento font-display text-xl font-titulo text-sobre-acento"
    >
      {iniciales}
    </span>
  );
}
