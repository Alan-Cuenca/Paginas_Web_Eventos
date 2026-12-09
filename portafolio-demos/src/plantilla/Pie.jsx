import Enlace from './Enlace';

const anio = new Date().getFullYear();

const estiloEnlace =
  'inline-flex min-h-11 items-center rounded-control hover:text-white hover:underline active:text-white';

export default function Pie({ negocio, columnas = [] }) {
  return (
    // El espacio inferior evita que los botones fijos tapen el texto.
    <footer className="bg-pie pt-12 pb-24 text-sm text-white/85 [--foco:white]">
      <div className="caja grid gap-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-3xl font-titulo text-balance text-white">{negocio.lema}</p>
          <p className="mt-4">
            {negocio.direccion}
            <br />
            {negocio.horario}
            <br />
            <span className="break-words">{negocio.correo}</span>
          </p>
        </div>
        {columnas.map((c) => (
          <nav key={c.titulo} aria-label={c.titulo}>
            <h2 className="font-display text-2xl font-titulo text-white">{c.titulo}</h2>
            <ul className="mt-2">
              {c.enlaces.map((e) => (
                <li key={e.href}>
                  <a href={e.href} className={estiloEnlace}>
                    {e.texto}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="caja mt-8">
        <div className="border-t border-white/25 pt-4">
          <p className="max-w-prose">
            © {anio} <span translate="no">{negocio.nombre}</span>.
            {negocio.aviso && ' Sitio de demostración: el negocio, las personas, los precios y las condiciones son ficticios.'}
          </p>
          {negocio.aviso && (
            <Enlace a="/" className={`${estiloEnlace} font-semibold underline`}>
              Ver las otras demos
            </Enlace>
          )}
        </div>
      </div>
    </footer>
  );
}
