import { useEffect, useState } from 'react';

export const MAXIMO = 9;
export const claveDe = (i) => `${i.id}|${i.talla}|${i.color}`;

// Lo guardado puede estar dañado o ser de un catálogo anterior: solo se acepta lo que aún existe.
function esValido(item, productos) {
  const producto = productos.find((p) => p.id === item?.id);
  return Boolean(
    producto &&
      producto.tallas.includes(item.talla) &&
      producto.colores.some((c) => c.nombre === item.color) &&
      Number.isInteger(item.cantidad) &&
      item.cantidad >= 1 &&
      item.cantidad <= MAXIMO,
  );
}

function leer(clave, productos) {
  try {
    const guardado = JSON.parse(window.localStorage.getItem(clave));
    return Array.isArray(guardado) ? guardado.filter((i) => esValido(i, productos)) : [];
  } catch {
    return [];
  }
}

export function useBolsa(clave, productos) {
  const [items, setItems] = useState(() => leer(clave, productos));
  const [quitado, setQuitado] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(clave, JSON.stringify(items));
    } catch {
      // Sin almacenamiento disponible, la bolsa dura mientras la página esté abierta.
    }
  }, [clave, items]);

  const lineas = items.map((item) => {
    const producto = productos.find((p) => p.id === item.id);
    return {
      ...item,
      clave: claveDe(item),
      producto,
      colorDatos: producto.colores.find((c) => c.nombre === item.color),
      // En centavos para que las sumas sean exactas.
      centavos: Math.round(producto.precio * 100) * item.cantidad,
    };
  });

  function agregar(id, talla, color) {
    const nuevo = { id, talla, color, cantidad: 1 };
    setQuitado(null);
    setItems((lista) => {
      const buscada = claveDe(nuevo);
      if (!lista.some((i) => claveDe(i) === buscada)) return [...lista, nuevo];
      return lista.map((i) => (claveDe(i) === buscada ? { ...i, cantidad: Math.min(i.cantidad + 1, MAXIMO) } : i));
    });
  }

  function cambiarCantidad(linea, cantidad) {
    const segura = Math.min(Math.max(cantidad, 1), MAXIMO);
    setItems((lista) => lista.map((i) => (claveDe(i) === linea ? { ...i, cantidad: segura } : i)));
  }

  function quitar(linea) {
    const posicion = items.findIndex((i) => claveDe(i) === linea);
    if (posicion < 0) return;
    setQuitado({ item: items[posicion], posicion });
    setItems(items.filter((_, n) => n !== posicion));
  }

  function deshacer() {
    if (!quitado) return;
    setItems((lista) => lista.toSpliced(quitado.posicion, 0, quitado.item));
    setQuitado(null);
  }

  return {
    lineas,
    unidades: lineas.reduce((suma, l) => suma + l.cantidad, 0),
    total: lineas.reduce((suma, l) => suma + l.centavos, 0) / 100,
    quitado,
    agregar,
    cambiarCantidad,
    quitar,
    deshacer,
  };
}
