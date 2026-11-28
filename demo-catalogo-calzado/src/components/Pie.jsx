import { negocio } from '../data/negocio';

const columnas = [
  {
    titulo: 'Tienda',
    enlaces: [
      { href: '#catalogo', texto: 'Catálogo' },
      { href: '#categorias', texto: 'Categorías' },
      { href: '#nosotros', texto: 'Sobre nosotros' },
    ],
  },
  {
    titulo: 'Ayuda',
    enlaces: [
      { href: '#como-pedir', texto: 'Cómo pedir' },
      { href: '#guia-tallas', texto: 'Guía de tallas' },
      { href: '#preguntas', texto: 'Preguntas frecuentes' },
    ],
  },
];

export default function Pie() {
  return (
    // El espacio inferior evita que el botón flotante tape el texto.
    <footer className="bg-tinta pt-12 pb-24 text-sm text-white/80">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-3xl font-semibold text-white">{negocio.lema}</p>
          <p className="mt-4">
            {negocio.direccion}
            <br />
            {negocio.horario}
            <br />
            {negocio.correo}
          </p>
        </div>
        {columnas.map((c) => (
          <nav key={c.titulo} aria-label={c.titulo}>
            <h2 className="font-display text-2xl font-semibold text-white">{c.titulo}</h2>
            <ul className="mt-2">
              {c.enlaces.map((e) => (
                <li key={e.href}>
                  <a
                    href={e.href}
                    className="inline-flex min-h-11 items-center rounded-xl hover:text-white hover:underline focus-visible:outline-white active:text-white"
                  >
                    {e.texto}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="mx-auto mt-8 max-w-6xl px-4 sm:px-6">
        <p className="border-t border-white/20 pt-4">
          © {new Date().getFullYear()} <span translate="no">{negocio.nombre}</span>. Sitio de demostración: la marca,
          los productos, los precios y las condiciones son ficticios.
        </p>
      </div>
    </footer>
  );
}
