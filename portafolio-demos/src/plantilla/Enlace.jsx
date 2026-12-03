import { irARuta } from './utils/rutas';

// Enlace entre páginas del sitio sin recargar. Con Ctrl, Cmd, Mayús o el botón central
// se comporta como un enlace normal.
export default function Enlace({ a, children, ...props }) {
  function seguir(evento) {
    if (evento.defaultPrevented || evento.button !== 0 || evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
    evento.preventDefault();
    irARuta(a);
  }

  return (
    <a href={a} onClick={seguir} {...props}>
      {children}
    </a>
  );
}
