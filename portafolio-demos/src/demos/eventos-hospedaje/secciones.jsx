import '@fontsource/marcellus/latin-400.css';
import Catalogo from '../../plantilla/Catalogo';
import Contacto from '../../plantilla/Contacto';
import DemoLayout from '../../plantilla/DemoLayout';
import Formulario from '../../plantilla/Formulario';
import Galeria from '../../plantilla/Galeria';
import Portada from '../../plantilla/Portada';
import Preguntas from '../../plantilla/Preguntas';
import Resenas from '../../plantilla/Resenas';
import Seccion from '../../plantilla/Seccion';
import Tarjeta from '../../plantilla/Tarjeta';
import { claseAccion } from '../../plantilla/utils/clases';
import { useFormulario } from '../../plantilla/utils/useFormulario';
import BarraCotizacion from './componentes/BarraCotizacion';
import Escena from './componentes/Escena';
import Paisaje from './componentes/Paisaje';
import { camposCotizacion, estimado, galeria, habitaciones, negocio, paquetes } from './datos';
import * as textos from './textos';
import './tema.css';

const dibujosGaleria = galeria.map((g) => ({ ...g, arte: <Escena tipo={g.dibujo} /> }));

export default function EventosHospedaje() {
  const cotizacion = useFormulario(camposCotizacion);
  const { titulo, intro, ...formulario } = textos.cotizacion;

  // Los botones de paquetes y habitaciones dejan la cotización ya empezada.
  function cotizar(valores) {
    cotizacion.fijar(valores);
    document.getElementById('cotizar').scrollIntoView();
  }

  const tipoEvento = cotizacion.valores.tipo === 'hospedaje' ? '' : cotizacion.valores.tipo;

  return (
    <DemoLayout
      tema="eventos-hospedaje"
      negocio={negocio}
      pagina={textos.pagina}
      enlaces={textos.enlaces}
      accion={textos.accion}
      columnasPie={textos.columnasPie}
      mensajeWhatsApp={textos.consulta}
      barra={textos.barra}
    >
      <Portada
        forma="inmersiva"
        titulo={textos.portada.titulo}
        texto={textos.portada.texto}
        visual={<Paisaje descripcion={textos.portada.altPaisaje} />}
        extra={<BarraCotizacion formulario={cotizacion} {...textos.barraCotizacion} />}
      />
      <Catalogo
        id="paquetes"
        titulo={textos.paquetes.titulo}
        intro={textos.paquetes.intro}
        items={paquetes}
        claseRejilla="grid grid-cols-1 gap-4 md:grid-cols-3"
        renderItem={(p) => (
          <Tarjeta
            variante="plan"
            item={p}
            etiqueta={p.destacado && textos.paquetes.destacado}
            media={<Escena tipo={p.dibujo} className="aspect-16/9 w-full" />}
            accion={
              <button
                type="button"
                onClick={() => cotizar({ paquete: p.id, tipo: tipoEvento })}
                aria-label={`${textos.paquetes.boton}: ${p.nombre}`}
                className={`${claseAccion('principal')} w-full cursor-pointer`}
              >
                {textos.paquetes.boton}
              </button>
            }
          />
        )}
      />
      <Catalogo
        id="hospedaje"
        titulo={textos.hospedaje.titulo}
        intro={textos.hospedaje.intro}
        tono="superficie"
        items={habitaciones}
        claseRejilla="grid grid-cols-1 gap-4 lg:grid-cols-3"
        renderItem={(h) => (
          <Tarjeta
            variante="fila"
            item={h}
            media={<Escena tipo={h.dibujo} className="aspect-3/4 w-full" />}
            accion={
              <button
                type="button"
                onClick={() => cotizar({ tipo: 'hospedaje', habitacion: h.id })}
                aria-label={`${textos.hospedaje.boton}: ${h.nombre}`}
                className="min-h-11 cursor-pointer rounded-control border-2 border-accion px-4 font-bold text-accion hover:bg-superficie active:bg-superficie"
              >
                {textos.hospedaje.boton}
              </button>
            }
          />
        )}
      />
      <Galeria {...textos.galeria} items={dibujosGaleria} />
      <Seccion id="cotizar" titulo={titulo} intro={intro} tono="oscuro" centrado>
        <Formulario formulario={cotizacion} prefijo="cotizar" precio={estimado} className="mx-auto max-w-xl text-left" {...formulario} />
      </Seccion>
      <Resenas resenas={textos.resenas} />
      <Preguntas titulo={textos.preguntas.titulo} intro={textos.preguntas.intro} preguntas={textos.preguntas.lista} />
      <Contacto titulo="Cómo llegar" negocio={negocio} mensaje={textos.consulta} llamar />
    </DemoLayout>
  );
}
