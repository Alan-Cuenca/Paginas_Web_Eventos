import Icono from '../Icono';

export default function BotonBolsa({ unidades, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-bolsa
      aria-label={`Abrir mi bolsa: ${unidades} ${unidades === 1 ? 'producto' : 'productos'}`}
      className="relative flex size-11 cursor-pointer items-center justify-center rounded-control hover:bg-superficie active:bg-superficie"
    >
      <Icono nombre="bolsa" />
      {unidades > 0 && (
        <span
          aria-hidden="true"
          className="absolute top-0 right-0 flex h-6 min-w-6 items-center justify-center rounded-full bg-accion px-1 text-sm font-bold text-sobre-accion tabular-nums"
        >
          {unidades}
        </span>
      )}
    </button>
  );
}
