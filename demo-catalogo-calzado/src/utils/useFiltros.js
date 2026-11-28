import { useEffect, useState } from 'react';
import { categorias, productos } from '../data/productos';

export const deCategoria = (categoria) =>
  categoria === 'todos' ? productos : productos.filter((p) => p.categoria === categoria);

export const tallasDe = (lista) => [...new Set(lista.flatMap((p) => p.tallas))].sort((a, b) => a - b);

export const filtrar = (categoria, talla) =>
  deCategoria(categoria).filter((p) => !talla || p.tallas.includes(talla));

// Lee ?categoria=mujer&talla=36. Los valores que no existen en el catálogo se ignoran.
function leerFiltros(busqueda) {
  const parametros = new URLSearchParams(busqueda);
  const pedida = parametros.get('categoria');
  const categoria = categorias.some((c) => c.id === pedida) ? pedida : 'todos';
  const numero = Number(parametros.get('talla'));
  const talla = tallasDe(deCategoria(categoria)).includes(numero) ? numero : null;
  return { categoria, talla };
}

export function useFiltros() {
  const [{ categoria, talla }, setFiltros] = useState(() => leerFiltros(window.location.search));

  // Guarda los filtros en la URL para poder compartirla, sin llenar el historial.
  useEffect(() => {
    const url = new URL(window.location.href);
    if (categoria === 'todos') url.searchParams.delete('categoria');
    else url.searchParams.set('categoria', categoria);
    if (talla) url.searchParams.set('talla', talla);
    else url.searchParams.delete('talla');
    window.history.replaceState(window.history.state, '', url);
  }, [categoria, talla]);

  function cambiarCategoria(nueva) {
    // Si la talla elegida no existe en la nueva categoría, se quita el filtro.
    setFiltros((f) => ({
      categoria: nueva,
      talla: tallasDe(deCategoria(nueva)).includes(f.talla) ? f.talla : null,
    }));
  }

  function cambiarTalla(nueva) {
    setFiltros((f) => ({ ...f, talla: nueva }));
  }

  const limpiar = () => setFiltros({ categoria: 'todos', talla: null });

  return { categoria, talla, cambiarCategoria, cambiarTalla, limpiar };
}
