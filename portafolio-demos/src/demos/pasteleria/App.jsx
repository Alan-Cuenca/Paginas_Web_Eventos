import Contacto from '../../plantilla/Contacto';
import Plantilla from '../../plantilla/Plantilla';
import Armador from './componentes/Armador';
import Tiempos from './componentes/Tiempos';
import Vitrina from './componentes/Vitrina';
import { negocio } from './datos';

const enlaces = [
  { href: '#arma', texto: 'Tu pastel' },
  { href: '#catalogo', texto: 'Vitrina' },
  { href: '#tiempos', texto: 'Tiempos' },
  { href: '#contacto', texto: 'Contacto' },
];

const columnasPie = [
  {
    titulo: 'Pedidos',
    enlaces: [
      { href: '#arma', texto: 'Arma tu pastel' },
      { href: '#catalogo', texto: 'Vitrina' },
    ],
  },
  {
    titulo: 'Ayuda',
    enlaces: [
      { href: '#tiempos', texto: 'Tiempos de entrega' },
      { href: '#contacto', texto: 'Contacto' },
    ],
  },
];

const consulta = `Hola ${negocio.nombre}, quiero hacer un pedido.`;

export default function App() {
  return (
    <Plantilla
      negocio={negocio}
      logo="/pasteleria/favicon.svg"
      enlaces={enlaces}
      forma="pildora"
      columnasPie={columnasPie}
      mensajeWhatsApp={consulta}
    >
      <Armador />
      <Vitrina />
      <Tiempos />
      <Contacto negocio={negocio} mensaje={consulta} titulo="Visítanos" />
    </Plantilla>
  );
}
