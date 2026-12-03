import { useState } from 'react';
import { useBolsa } from './useBolsa';

// Estado de una tienda: bolsa, producto abierto y ventana de la bolsa.
export function useTienda(clave, productos) {
  const bolsa = useBolsa(clave, productos);
  const [producto, setProducto] = useState(null);
  const [bolsaAbierta, setBolsaAbierta] = useState(false);

  return {
    bolsa,
    producto,
    bolsaAbierta,
    abrir: setProducto,
    cerrarProducto: () => setProducto(null),
    verBolsa: () => {
      setProducto(null);
      setBolsaAbierta(true);
    },
    cerrarBolsa: () => setBolsaAbierta(false),
  };
}
