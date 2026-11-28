import { vitrinas } from '../data/productos';
import { rutaFoto } from '../utils/fotos';
import { deCategoria } from '../utils/useFiltros';
import Ilustracion from './Ilustracion';

export default function Categorias({ onElegir }) {
  function elegir(evento, id) {
    // Con Ctrl, Cmd o Mayús se respeta el gesto de abrir en otra pestaña.
    if (evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
    evento.preventDefault();
    onElegir(id);
  }

  return (
    <section id="categorias" aria-labelledby="titulo-categorias" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20">
      <h2 id="titulo-categorias" className="font-display text-5xl font-bold text-balance">
        Para toda la familia
      </h2>
      <ul className="mt-6 grid grid-cols-3 gap-2 md:gap-6">
        {vitrinas.map((v) => {
          const foto = rutaFoto(`categoria-${v.id}`);
          return (
            <li key={v.id}>
              <a
                href={`?categoria=${v.id}#catalogo`}
                onClick={(e) => elegir(e, v.id)}
                className="group block rounded-2xl active:text-tinta-suave"
              >
                {foto ? (
                  <img src={foto} alt="" width="800" height="1000" loading="lazy" className="aspect-4/5 w-full rounded-2xl object-cover" />
                ) : (
                  <Ilustracion tipo={v.dibujo.tipo} color={v.dibujo.color} descripcion="" className="aspect-4/5 w-full rounded-2xl" />
                )}
                <span className="mt-2 block font-display text-2xl leading-tight font-bold group-hover:underline md:text-3xl">
                  {v.nombre}
                </span>
                <span className="block text-sm text-tinta-suave">{deCategoria(v.id).length} modelos</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
