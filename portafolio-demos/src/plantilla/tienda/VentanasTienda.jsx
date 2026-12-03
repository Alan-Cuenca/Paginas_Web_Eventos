import Dialogo from '../Dialogo';
import Bolsa from './Bolsa';
import DetalleProducto from './DetalleProducto';

// Espera a que se pinte el cambio antes de desplazar.
const irA = (id) => requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());

// Las dos ventanas de una tienda: detalle del producto y bolsa.
export default function VentanasTienda({ tienda, negocio, imagen, nota, tallaInicial, conGuia = false }) {
  const { bolsa, producto } = tienda;

  const verGuia = (e) => {
    e.preventDefault();
    tienda.cerrarProducto();
    irA('guia-tallas');
  };

  return (
    <>
      <Dialogo abierto={producto !== null} titulo={producto?.nombre ?? ''} ancho="md:max-w-3xl" onCerrar={tienda.cerrarProducto}>
        {producto && (
          <DetalleProducto
            key={producto.id}
            negocio={negocio}
            producto={producto}
            tallaInicial={tallaInicial}
            imagen={imagen}
            nota={nota}
            onAgregar={bolsa.agregar}
            onVerBolsa={tienda.verBolsa}
            onGuia={conGuia ? verGuia : undefined}
          />
        )}
      </Dialogo>
      <Dialogo abierto={tienda.bolsaAbierta} titulo="Mi bolsa" onCerrar={tienda.cerrarBolsa}>
        <Bolsa
          bolsa={bolsa}
          negocio={negocio}
          imagen={imagen}
          onSeguir={() => {
            tienda.cerrarBolsa();
            irA('catalogo');
          }}
        />
      </Dialogo>
    </>
  );
}
