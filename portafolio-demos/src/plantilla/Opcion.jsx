// Botón de selección basado en un radio nativo: funciona con teclado y lector de pantalla.
export default function Opcion({ name, value, checked, onChange, children }) {
  return (
    <label className="relative cursor-pointer">
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="peer sr-only" />
      <span className="flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-control border border-borde bg-campo px-3 text-sm font-semibold peer-checked:border-accion peer-checked:bg-accion peer-checked:text-sobre-accion peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-tinta peer-active:ring-2 peer-active:ring-tinta">
        {children}
      </span>
    </label>
  );
}
