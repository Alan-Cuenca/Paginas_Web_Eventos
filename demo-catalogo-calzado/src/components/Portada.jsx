import { negocio } from '../data/negocio';
import { dibujosPortada } from '../data/productos';
import { rutaFoto } from '../utils/fotos';
import Ilustracion from './Ilustracion';

export default function Portada() {
  const foto = rutaFoto('portada');

  return (
    <section id="inicio" aria-labelledby="titulo-inicio" className="bg-tinta text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pt-8 pb-12 sm:px-6 md:grid-cols-2 md:py-12">
        <div>
          <h1 id="titulo-inicio" className="font-display text-6xl leading-none font-bold text-balance md:text-8xl">
            {negocio.campana.titulo}
          </h1>
          <p className="mt-4 max-w-md text-lg text-white/90">{negocio.campana.texto}</p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <a
              href="#catalogo"
              className="flex min-h-12 items-center justify-center rounded-xl bg-white px-6 text-lg font-bold text-tinta hover:bg-niebla focus-visible:outline-white active:bg-niebla"
            >
              Ver el catálogo
            </a>
            <a
              href="#tallas"
              className="flex min-h-12 items-center justify-center rounded-xl border border-white px-6 text-lg font-bold hover:bg-white/10 focus-visible:outline-white active:bg-white/10"
            >
              Buscar mi talla
            </a>
          </div>
        </div>

        {foto ? (
          <img
            src={foto}
            alt="Campaña de la nueva colección de calzado"
            width="1200"
            height="1500"
            fetchPriority="high"
            className="aspect-4/5 w-full rounded-2xl object-cover"
          />
        ) : (
          <div className="grid grid-cols-2 gap-4" role="img" aria-label="Ilustración de cuatro modelos de la colección">
            {dibujosPortada.map((d, i) => (
              <Ilustracion
                key={d.tipo}
                tipo={d.tipo}
                color={d.color}
                descripcion=""
                className={`aspect-square w-full rounded-2xl ${i % 2 ? 'translate-y-4' : ''}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
