import CargaDemo from './CargaDemo';
import { demos } from './demos/registro';
import { useRuta } from './plantilla/utils/rutas';
import Inicio from './portafolio/Inicio';
import NoEncontrada from './portafolio/NoEncontrada';

export default function App() {
  const ruta = useRuta();
  if (ruta === '/') return <Inicio />;

  const demo = demos.find((d) => d.ruta === ruta);
  if (!demo) return <NoEncontrada />;

  return (
    <CargaDemo key={demo.slug}>
      <demo.Pagina />
    </CargaDemo>
  );
}
