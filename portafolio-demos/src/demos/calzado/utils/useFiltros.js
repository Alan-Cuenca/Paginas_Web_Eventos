import { useEffect, useState } from 'react';
import { sinTildes } from '../../../plantilla/utils/texto';
import { categorias, productos, tipos } from '../datos';

export const deCategoria = (categoria) =>
  categoria === 'todos' ? productos : productos.filter((p) => p.categoria === categoria);

export const tallasDe = (lista) => [...new Set(lista.flatMap((p) => p.tallas))].sort((a, b) => a - b);

const normalizar = (texto) => sinTildes(texto).trim();

export function filtrar({ categoria, talla, tipo, busqueda }) {
  const palabras = normalizar(busqueda).split(/\s+/).filter(Boolean);
  return deCategoria(categoria).filter((p) => {
    const texto = normalizar(`${p.nombre} ${p.colores.map((c) => c.nombre).join(' ')}`);
    return (
      (!talla || p.tallas.includes(talla)) &&
      (tipo === 'todos' || p.tipo === tipo) &&
      palabras.every((palabra) => texto.includes(palabra))
    );
  });
}

export const sinFiltros = { categoria: 'todos', talla: null, tipo: 'todos', busqueda: '' };

// Lee ?categoria=mujer&talla=36&tipo=bota&q=cafe. Los valores que no existen se ignoran.
function leerFiltros(consulta) {
  const parametros = new URLSearchParams(consulta);
  const valido = (lista, valor) => (lista.some((x) => x.id === valor) ? valor : 'todos');
  const categoria = valido(categorias, parametros.get('categoria'));
  const numero = Number(parametros.get('talla'));
  return {
    categoria,
    talla: tallasDe(deCategoria(categoria)).includes(numero) ? numero : null,
    tipo: valido(tipos, parametros.get('tipo')),
    busqueda: (parametros.get('q') ?? '').slice(0, 60),
  };
}

export function useFiltros() {
  const [filtros, setFiltros] = useState(() => leerFiltros(window.location.search));
  const { categoria, talla, tipo, busqueda } = filtros;

  // Guarda los filtros en la URL para poder compartirla, sin llenar el historial.
  useEffect(() => {
    const url = new URL(window.location.href);
    const valores = {
      categoria: categoria === 'todos' ? '' : categoria,
      talla: talla ?? '',
      tipo: tipo === 'todos' ? '' : tipo,
      q: busqueda.trim(),
    };
    for (const [clave, valor] of Object.entries(valores)) {
      if (valor) url.searchParams.set(clave, valor);
      else url.searchParams.delete(clave);
    }
    window.history.replaceState(window.history.state, '', url);
  }, [categoria, talla, tipo, busqueda]);

  const cambiar = (cambios) => setFiltros((f) => ({ ...f, ...cambios }));

  function cambiarCategoria(nueva) {
    // Si la talla elegida no existe en la nueva categoría, se quita ese filtro.
    setFiltros((f) => ({
      ...f,
      categoria: nueva,
      talla: tallasDe(deCategoria(nueva)).includes(f.talla) ? f.talla : null,
    }));
  }

  return {
    ...filtros,
    cambiarCategoria,
    cambiarTalla: (nueva) => cambiar({ talla: nueva }),
    cambiarTipo: (nuevo) => cambiar({ tipo: nuevo }),
    cambiarBusqueda: (texto) => cambiar({ busqueda: texto }),
    // Para las tarjetas de categoría: muestra todo lo de esa categoría.
    verCategoria: (id) => setFiltros({ ...sinFiltros, categoria: id }),
    limpiar: () => setFiltros(sinFiltros),
  };
}
