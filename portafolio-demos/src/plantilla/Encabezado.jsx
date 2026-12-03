// Encabezado fijo con tres formas:
//   'barra'    marca a la izquierda y secciones a la derecha
//   'centrada' marca al centro y secciones debajo
//   'pildora'  barra redondeada que flota sobre el fondo
const formas = {
  barra: {
    cabecera: 'border-b border-superficie bg-fondo',
    caja: 'mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-1 px-4 py-2 sm:px-6',
    marca: 'mr-auto',
    nav: 'order-last w-full md:order-none md:w-auto',
    lista: 'flex justify-between gap-1',
  },
  centrada: {
    cabecera: 'border-b border-tinta bg-fondo',
    caja: 'mx-auto flex max-w-6xl flex-col items-center px-4 pt-2 sm:px-6',
    marca: '',
    nav: 'w-full',
    lista: 'flex justify-center gap-1 sm:gap-6',
  },
  pildora: {
    cabecera: 'bg-fondo px-2 py-2 sm:px-4',
    caja: 'mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-1 rounded-tarjeta bg-campo px-3 py-1 shadow-sm sm:px-4',
    marca: 'mr-auto',
    nav: 'order-last w-full md:order-none md:w-auto',
    lista: 'flex justify-between gap-1',
  },
};

export default function Encabezado({ marca, logo, enlaces, forma = 'barra', acciones }) {
  const estilo = formas[forma];

  return (
    <header className={`sticky top-0 z-20 ${estilo.cabecera}`}>
      <div className={estilo.caja}>
        <a
          href="#inicio"
          className={`flex min-h-11 items-center gap-2 rounded-control font-display text-2xl font-titulo active:text-tinta-suave ${estilo.marca}`}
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
                  className="flex min-h-11 items-center justify-center rounded-control px-2 font-medium whitespace-nowrap text-tinta-suave hover:bg-superficie hover:text-tinta active:bg-superficie md:px-3"
                >
                  {enlace.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {acciones && <div className="flex gap-1">{acciones}</div>}
      </div>
    </header>
  );
}
