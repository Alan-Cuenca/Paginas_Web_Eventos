import Seccion from './Seccion';

// Reseñas de muestra: siempre van rotuladas como ejemplo.
export default function Resenas({ id = 'resenas', titulo = 'Así se verían las reseñas', tono, resenas }) {
  return (
    <Seccion
      id={id}
      titulo={titulo}
      tono={tono}
      intro="Textos inventados para mostrar el diseño. Un negocio real publica solo opiniones verdaderas y con permiso."
    >
      <ul className="grid gap-4 md:grid-cols-3">
        {resenas.map((r) => (
          <li key={r.autor} className="flex flex-col rounded-tarjeta bg-campo p-5 text-tinta">
            <p className="self-start rounded-full border border-borde px-3 py-1 text-sm font-semibold">Reseña de ejemplo</p>
            <blockquote className="my-3">“{r.texto}”</blockquote>
            <p className="mt-auto text-sm text-tinta-suave">{r.autor}</p>
          </li>
        ))}
      </ul>
    </Seccion>
  );
}
