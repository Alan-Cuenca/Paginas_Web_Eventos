import BotonWhatsApp from '../../../plantilla/BotonWhatsApp';
import Catalogo from '../../../plantilla/Catalogo';
import Opcion from '../../../plantilla/Opcion';
import { formatoPrecio } from '../../../plantilla/utils/formato';
import { useParametro } from '../../../plantilla/utils/useParametro';
import { categorias, negocio, productos } from '../datos';
import Dulce from './Dulce';

const idsCategoria = categorias.map((c) => c.id);

// Fila: dibujo a un lado, datos y pedido directo al otro.
function Fila({ producto }) {
  const precio = formatoPrecio(producto.precio);

  return (
    <article className="flex w-full gap-3 rounded-tarjeta bg-campo p-3">
      <Dulce producto={producto} className="w-24 shrink-0 self-start rounded-tarjeta sm:w-32" />
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="font-display text-lg leading-snug font-titulo text-balance">{producto.nombre}</h3>
        <p className="text-sm text-tinta-suave">{producto.descripcion}</p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-2 pt-2">
          <p>
            <span className="block text-xl font-bold tabular-nums">{precio}</span>
            <span className="block text-sm text-tinta-suave">{producto.unidad}</span>
          </p>
          <BotonWhatsApp
            mensaje={`Hola ${negocio.nombre}, quiero pedir: ${producto.nombre} (${producto.unidad.toLowerCase()}), ${precio}. ¿Hay disponible?`}
            etiqueta={`Pedir ${producto.nombre} por WhatsApp`}
          >
            Pedir
          </BotonWhatsApp>
        </div>
      </div>
    </article>
  );
}

export default function Vitrina() {
  const [categoria, setCategoria] = useParametro('categoria', idsCategoria, 'todo');
  const visibles = productos.filter((p) => categoria === 'todo' || p.categoria === categoria);

  const controles = (
    <fieldset>
      <legend className="sr-only">Categoría</legend>
      <div className="flex flex-wrap gap-2">
        {categorias.map((c) => (
          <Opcion key={c.id} name="categoria" value={c.id} checked={categoria === c.id} onChange={() => setCategoria(c.id)}>
            {c.nombre}
          </Opcion>
        ))}
      </div>
    </fieldset>
  );

  return (
    <Catalogo
      titulo="La vitrina"
      intro="Cajas y tortas listas. Toca “Pedir” y el mensaje sale escrito."
      controles={controles}
      items={visibles}
      onLimpiar={() => setCategoria('todo')}
      claseRejilla="grid gap-3 md:grid-cols-2 md:gap-4"
      renderItem={(p) => <Fila producto={p} />}
    />
  );
}
