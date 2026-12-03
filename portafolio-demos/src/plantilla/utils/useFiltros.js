import { useEffect, useState } from 'react';
import { sinTildes } from './texto';

// Filtros definidos por datos. Cada definición lleva:
//   id, etiqueta, tipo ('chips', 'lista' o 'busqueda')
//   porDefecto   valor que significa "sin filtrar"
//   opciones     lista de { id, nombre }, o función(valores) que la devuelve
//   coincide     función(item, valor) para chips y lista
//   texto        función(item) con el texto donde busca el filtro 'busqueda'
// Los valores se guardan en la dirección (?categoria=mujer) para poder compartirla.

export const opcionesDe = (def, valores) =>
  typeof def.opciones === 'function' ? def.opciones(valores) : def.opciones;

const inicial = (def) => def.porDefecto ?? '';

// Acepta solo valores que existen. Va en orden, para que unas opciones dependan de otras.
function validar(definiciones, entrada) {
  const valores = Object.fromEntries(definiciones.map((d) => [d.id, inicial(d)]));
  for (const def of definiciones) {
    const valor = entrada[def.id];
    if (valor == null) continue;
    if (def.tipo === 'busqueda') valores[def.id] = String(valor).slice(0, 60);
    else if (opcionesDe(def, valores).some((o) => String(o.id) === String(valor))) valores[def.id] = String(valor);
  }
  return valores;
}

const activo = (def, valor) => (def.tipo === 'busqueda' ? valor.trim() !== '' : valor !== inicial(def));

function filtrar(definiciones, items, valores) {
  return items.filter((item) =>
    definiciones.every((def) => {
      const valor = valores[def.id];
      if (!activo(def, valor)) return true;
      if (def.tipo !== 'busqueda') return def.coincide(item, valor);
      const donde = sinTildes(def.texto(item));
      return sinTildes(valor).split(/\s+/).filter(Boolean).every((palabra) => donde.includes(palabra));
    }),
  );
}

export function useFiltros(definiciones, items) {
  const [valores, setValores] = useState(() =>
    validar(definiciones, Object.fromEntries(new URLSearchParams(window.location.search))),
  );

  useEffect(() => {
    const url = new URL(window.location.href);
    for (const def of definiciones) {
      if (activo(def, valores[def.id])) url.searchParams.set(def.id, valores[def.id].trim());
      else url.searchParams.delete(def.id);
    }
    window.history.replaceState(window.history.state, '', url);
  }, [definiciones, valores]);

  const cambiar = (id, valor) => setValores((v) => validar(definiciones, { ...v, [id]: valor }));
  const limpiar = () => setValores(validar(definiciones, {}));

  const aplicados = definiciones
    .filter((def) => activo(def, valores[def.id]))
    .map((def) => {
      const valor = valores[def.id];
      const opcion = def.tipo === 'busqueda' ? null : opcionesDe(def, valores).find((o) => String(o.id) === valor);
      return {
        id: def.id,
        texto: opcion ? (def.chip?.(opcion) ?? opcion.nombre) : `“${valor.trim()}”`,
        quitar: () => cambiar(def.id, inicial(def)),
      };
    });

  return {
    definiciones,
    valores,
    cambiar,
    limpiar,
    // Borra todo y deja solo lo indicado.
    fijar: (nuevos) => setValores(validar(definiciones, nuevos)),
    visibles: filtrar(definiciones, items, valores),
    aplicados,
  };
}
