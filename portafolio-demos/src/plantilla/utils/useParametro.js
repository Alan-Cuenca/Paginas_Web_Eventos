import { useEffect, useState } from 'react';

// Un filtro que se guarda en la dirección (?nombre=valor) para poder compartirlo.
// Los valores que no están en la lista se ignoran.
export function useParametro(nombre, validos, porDefecto) {
  const [valor, setValor] = useState(() => {
    const leido = new URLSearchParams(window.location.search).get(nombre);
    return validos.find((v) => String(v) === leido) ?? porDefecto;
  });

  useEffect(() => {
    const url = new URL(window.location.href);
    if (valor === porDefecto) url.searchParams.delete(nombre);
    else url.searchParams.set(nombre, valor);
    window.history.replaceState(window.history.state, '', url);
  }, [nombre, valor, porDefecto]);

  return [valor, setValor];
}
