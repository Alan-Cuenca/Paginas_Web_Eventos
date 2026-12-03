import { useState } from 'react';
import Contacto from '../../plantilla/Contacto';
import Dialogo from '../../plantilla/Dialogo';
import Plantilla from '../../plantilla/Plantilla';
import CatalogoRopa from './componentes/CatalogoRopa';
import DetallePrenda from './componentes/DetallePrenda';
import Perchero from './componentes/Perchero';
import Probador from './componentes/Probador';
import { negocio } from './datos';

const enlaces = [
  { href: '#catalogo', texto: 'Colección' },
  { href: '#probador', texto: 'Probador' },
  { href: '#contacto', texto: 'Contacto' },
];

const columnasPie = [
  {
    titulo: 'Boutique',
    enlaces: [
      { href: '#inicio', texto: 'Perchero' },
      { href: '#catalogo', texto: 'Colección' },
    ],
  },
  {
    titulo: 'Visítanos',
    enlaces: [
      { href: '#probador', texto: 'Probador' },
      { href: '#contacto', texto: 'Contacto' },
    ],
  },
];

const consulta = `Hola ${negocio.nombre}, quiero saber qué prendas tienen disponibles.`;

export default function App() {
  const [prenda, setPrenda] = useState(null);

  return (
    <>
      <Plantilla
        negocio={negocio}
        enlaces={enlaces}
        forma="centrada"
        columnasPie={columnasPie}
        mensajeWhatsApp={consulta}
      >
        <Perchero onAbrir={setPrenda} />
        <CatalogoRopa onAbrir={setPrenda} />
        <Probador />
        <Contacto negocio={negocio} mensaje={consulta} titulo="La boutique" />
      </Plantilla>

      <Dialogo abierto={prenda !== null} titulo={prenda?.nombre ?? ''} ancho="md:max-w-3xl" onCerrar={() => setPrenda(null)}>
        {prenda && <DetallePrenda key={prenda.id} prenda={prenda} />}
      </Dialogo>
    </>
  );
}
