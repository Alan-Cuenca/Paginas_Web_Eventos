import Dialogo from '../Dialogo';
import Bolsa from './Bolsa';
import DetalleProducto from './DetalleProducto';

// Espera a que se pinte el cambio antes de desplazar.
const irA = (id) => requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());

// Las dos ventanas de una tienda: detalle del producto y bolsa.
// "miniatura" es la imagen en la bolsa, si es distinta de la del detalle.
export default function VentanasTienda({ tienda, negocio, imagen, miniatura = imagen, nota, tallaInicial, conGuia = false, ayudaTalla }) {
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
            ayudaTalla={ayudaTalla}
          />
        )}
      </Dialogo>
      <Dialogo abierto={tienda.bolsaAbierta} titulo="Mi bolsa" onCerrar={tienda.cerrarBolsa}>
        <Bolsa
          bolsa={bolsa}
          negocio={negocio}
          imagen={miniatura}
          onSeguir={() => {
            tienda.cerrarBolsa();
            irA('catalogo');
          }}
        />
      </Dialogo>
    </>
  );
}
