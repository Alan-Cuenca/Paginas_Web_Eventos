import BotonWhatsApp from '../../../plantilla/BotonWhatsApp';

// El probador de la boutique: un telón que se corre a medida que se baja.
export default function Cabina({ titulo, puntos, boton, mensaje, nota }) {
  return (
    <section
      id="probador"
      aria-labelledby="titulo-probador"
      className="cabina relative overflow-hidden bg-accion text-sobre-accion [--foco:var(--color-sobre-accion)]"
    >
      <div className="caja py-12 text-center md:py-20">
        <h2 id="titulo-probador" className="titulo-seccion">
          {titulo}
        </h2>
        <ul className="mt-8 grid gap-8 md:grid-cols-3">
          {puntos.map((p) => (
            <li key={p.titulo} className="mx-auto max-w-64">
              <p className="font-display text-4xl font-titulo">{p.titulo}</p>
              <p className="mt-2 text-balance">{p.texto}</p>
            </li>
          ))}
        </ul>
        <BotonWhatsApp mensaje={mensaje} className="mx-auto mt-8 max-w-sm border border-white">
          {boton}
        </BotonWhatsApp>
        <p className="mt-6 text-sm">{nota}</p>
      </div>
      <span aria-hidden="true" className="telon telon-izquierdo" />
      <span aria-hidden="true" className="telon telon-derecho" />
    </section>
  );
}
