import { demos } from '../demos/registro';
import Enlace from '../plantilla/Enlace';

export default function Inicio() {
  return (
    <main className="caja py-12">
      <h1 className="titulo-seccion">Demos para negocios</h1>
      <ul className="mt-6 space-y-2">
        {demos.map((d) => (
          <li key={d.slug}>
            <Enlace a={d.ruta} className="inline-flex min-h-11 items-center underline">
              {d.rubro}
            </Enlace>
          </li>
        ))}
      </ul>
    </main>
  );
}
