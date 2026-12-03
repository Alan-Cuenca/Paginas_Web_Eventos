// Encabezado fijo con cuatro formas:
//   'barra'    marca a la izquierda y secciones a la derecha
//   'centrada' marca al centro y secciones debajo
//   'pildora'  barra redondeada que flota sobre el fondo
//   'oscura'   como 'barra', sobre el color del pie
const claro = 'text-tinta-suave hover:bg-superficie hover:text-tinta active:bg-superficie';
const enFila = {
  marca: 'mr-auto',
  nav: 'order-last w-full md:order-none md:w-auto',
  lista: 'flex justify-between gap-1',
};

const formas = {
  barra: {
    ...enFila,
    cabecera: 'border-b border-superficie bg-fondo',
    caja: 'caja flex flex-wrap items-center gap-x-4 gap-y-1 py-2',
    enlace: claro,
  },
  centrada: {
    cabecera: 'border-b border-tinta bg-fondo',
    caja: 'caja relative flex flex-col items-center pt-2',
    marca: '',
    nav: 'w-full',
    lista: 'flex justify-center gap-1 sm:gap-6',
    acciones: 'absolute top-2 right-2 sm:right-4',
    enlace: claro,
  },
  pildora: {
    ...enFila,
    cabecera: 'bg-fondo px-2 py-2 sm:px-4',
    caja: 'mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-1 rounded-tarjeta bg-campo px-3 py-1 shadow-sm sm:px-4',
    enlace: claro,
  },
  oscura: {
    ...enFila,
    cabecera: 'bg-pie text-white [--foco:white]',
    caja: 'caja flex flex-wrap items-center gap-x-4 gap-y-1 py-2',
    enlace: 'text-white/85 hover:bg-white/10 hover:text-white active:bg-white/10',
  },
};

export default function Encabezado({ marca, logo, enlaces, forma = 'barra', accion, acciones }) {
  const estilo = formas[forma];

  return (
    <header className={`sticky top-0 z-20 ${estilo.cabecera}`}>
      <div className={estilo.caja}>
        <a
          href="#inicio"
          className={`flex min-h-11 items-center gap-2 rounded-control font-display text-xl font-titulo sm:text-2xl ${estilo.marca}`}
        >
          {logo && <img src={logo} alt="" width="32" height="32" />}
          <span translate="no">{marca}</span>
        </a>

        <nav aria-label="Secciones" className={estilo.nav}>
          <ul className={estilo.lista}>
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <a
                  href={enlace.href}
                  className={`flex min-h-11 items-center justify-center rounded-control px-2 font-medium whitespace-nowrap md:px-3 ${estilo.enlace}`}
                >
                  {enlace.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {accion && (
          <a
            href={accion.href}
            className="flex min-h-11 items-center rounded-control bg-acento px-4 text-sm font-bold text-sobre-acento hover:brightness-95 active:brightness-95"
          >
            {accion.texto}
          </a>
        )}
        {acciones && <div className={`flex gap-1 ${estilo.acciones ?? ''}`}>{acciones}</div>}
      </div>
    </header>
  );
}
