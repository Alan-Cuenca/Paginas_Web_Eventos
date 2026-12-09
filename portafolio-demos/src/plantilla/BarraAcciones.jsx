import Icono from './Icono';
import { enlaceLlamada, enlaceMapa, enlaceWhatsApp, numeroWhatsApp } from './utils/whatsapp';

const externo = { target: '_blank', rel: 'noopener noreferrer' };

function destino(item) {
  if (item.llamar) return { href: enlaceLlamada };
  if (item.mapa) return { href: enlaceMapa(item.mapa), ...externo };
  if (item.mensaje) return { href: numeroWhatsApp ? enlaceWhatsApp(item.mensaje) : null, ...externo };
  return { href: item.href };
}

// Barra fija en celular con las acciones de un toque. En escritorio no se muestra.
export default function BarraAcciones({ items }) {
  return (
    <nav
      aria-label="Acciones rápidas"
      className="fixed inset-x-0 bottom-0 z-10 border-t border-borde bg-campo pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="grid auto-cols-fr grid-flow-col">
        {items.map((item) => {
          const enlace = destino(item);
          if (!enlace.href) return null;
          return (
            <li key={item.texto}>
              <a
                {...enlace}
                className={`flex min-h-16 flex-col items-center justify-center gap-1 text-sm font-semibold -outline-offset-4 ${item.destacada ? 'bg-accion text-sobre-accion focus-visible:outline-current' : 'text-tinta active:bg-superficie'}`}
              >
                <Icono nombre={item.icono} />
                {item.texto}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
