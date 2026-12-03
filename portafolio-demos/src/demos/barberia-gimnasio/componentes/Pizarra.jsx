import Seccion from '../../../plantilla/Seccion';
import Tarjeta from '../../../plantilla/Tarjeta';
import { lista } from '../datos';

// Los precios como la pizarra del local.
export default function Pizarra({ titulo, intro }) {
  return (
    <Seccion id="precios" titulo={titulo} intro={intro}>
      <div className="grid grid-cols-1 gap-8 rounded-tarjeta border-4 border-acento bg-pie p-5 text-white md:grid-cols-3 md:p-8">
        {lista.map((g) => (
          <div key={g.grupo}>
            <h3 className="border-b-2 border-acento pb-2 font-display text-2xl font-titulo text-acento uppercase">{g.grupo}</h3>
            <ul className="mt-4 space-y-4">
              {g.servicios.map((s) => (
                <li key={s.id} className="flex">
                  <Tarjeta variante="linea" item={s} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Seccion>
  );
}
