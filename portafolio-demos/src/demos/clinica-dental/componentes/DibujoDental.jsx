// Íconos propios: un diente y una señal que distingue cada servicio.
const diente =
  'M20 8c5 0 7 3 12 3s7-3 12-3c8 0 12 6 12 14 0 7-4 10-5 17-1 8-2 17-7 17s-4-15-12-15-7 15-12 15-6-9-7-17c-1-7-5-10-5-17 0-8 4-14 12-14Z';

const senales = {
  revision: <path d="M58 52a9 9 0 1 0 .1 0ZM65 68l8 8" />,
  limpieza: <path d="M62 8v14M55 15h14M70 30v8M66 34h8" />,
  calza: <path d="M24 26q8 8 16 0v-4q-8 4-16 0Z" fill="var(--color-acento)" />,
  ortodoncia: <path d="M8 28h48M18 23v10M32 23v10M46 23v10" />,
  ninos: <path d="M22 30h0M42 30h0M23 38q9 9 18 0" />,
  aclarado: <path d="M66 46l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="var(--color-acento)" />,
};

export default function DibujoDental({ tipo }) {
  return (
    <span className="flex size-20 items-center justify-center rounded-full bg-superficie">
      <svg viewBox="0 0 80 80" aria-hidden="true" className="size-14">
        <g fill="none" stroke="var(--color-accion)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <path d={diente} fill="var(--color-campo)" />
          {senales[tipo]}
        </g>
      </svg>
    </span>
  );
}
