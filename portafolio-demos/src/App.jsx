import CargaDemo from './CargaDemo';
import { demos } from './demos/registro';
import { useRuta } from './plantilla/utils/rutas';
import Inicio from './portafolio/Inicio';
import NoEncontrada from './portafolio/NoEncontrada';

// Para publicar el sitio de un solo cliente: VITE_SITIO=<carpeta de la demo>.
const sitioUnico = demos.find((d) => d.slug === import.meta.env.VITE_SITIO);

export default function App() {
  const ruta = useRuta();
  if (!sitioUnico && ruta === '/') return <Inicio />;

  const demo = sitioUnico ?? demos.find((d) => d.ruta === ruta);
  if (!demo) return <NoEncontrada />;

  return (
    <CargaDemo key={demo.slug}>
      <demo.Pagina />
    </CargaDemo>
  );
}
