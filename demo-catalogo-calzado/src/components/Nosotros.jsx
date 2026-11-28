import { negocio } from '../data/negocio';

export default function Nosotros() {
  return (
    <section id="nosotros" aria-labelledby="titulo-nosotros" className="border-b border-niebla">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20">
        <h2 id="titulo-nosotros" className="font-display text-5xl font-bold text-balance">
          Sobre nosotros
        </h2>
        <p className="mt-4 max-w-prose text-lg">
          En <span translate="no">{negocio.nombre}</span> creemos que un buen par de zapatos te acompaña todo el día: al trabajo, a la
          escuela o al paseo del fin de semana. Por eso escogemos modelos cómodos, resistentes y a un precio
          justo.
        </p>
        <p className="mt-3 max-w-prose text-lg">
          Somos un negocio de ejemplo: esta historia, los productos y los precios son ficticios y sirven para
          mostrarte cómo se puede ver tu propio catálogo en línea.
        </p>
      </div>
    </section>
  );
}
