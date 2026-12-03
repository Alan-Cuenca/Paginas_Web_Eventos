import Seccion from '../../../plantilla/Seccion';
import { deCategoria, vitrinas } from '../datos';
import { rutaFoto } from '../utils/fotos';
import Ilustracion from './Ilustracion';

export default function Categorias({ titulo, onElegir }) {
  function elegir(evento, id) {
    // Con Ctrl, Cmd o Mayús se respeta el gesto de abrir en otra pestaña.
    if (evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
    evento.preventDefault();
    onElegir(id);
  }

  return (
    <Seccion id="categorias" titulo={titulo}>
      <ul className="grid grid-cols-3 gap-2 md:gap-6">
        {vitrinas.map((v) => {
          const foto = rutaFoto(`categoria-${v.id}`);
          return (
            <li key={v.id}>
              <a
                href={`?categoria=${v.id}#catalogo`}
                onClick={(e) => elegir(e, v.id)}
                className="group block rounded-tarjeta active:text-tinta-suave"
              >
                {foto ? (
                  <img src={foto} alt="" width="800" height="1000" loading="lazy" className="aspect-4/5 w-full rounded-tarjeta object-cover" />
                ) : (
                  <Ilustracion tipo={v.dibujo.tipo} color={v.dibujo.color} descripcion="" className="aspect-4/5 w-full rounded-tarjeta" />
                )}
                <span className="mt-2 block font-display text-2xl leading-tight font-titulo group-hover:underline md:text-3xl">
                  {v.nombre}
                </span>
                <span className="block text-sm text-tinta-suave">{deCategoria(v.id).length} modelos</span>
              </a>
            </li>
          );
        })}
      </ul>
    </Seccion>
  );
}
