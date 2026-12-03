import { useState } from 'react';

const vacio = (campo) => campo.porDefecto ?? (campo.tipo === 'casillas' ? [] : '');

export const opcionesDeCampo = (campo, valores) =>
  typeof campo.opciones === 'function' ? campo.opciones(valores) : campo.opciones;

// Estado de un formulario definido por datos. "inicial" puede preseleccionar valores.
export function useFormulario(campos, inicial = {}) {
  const [valores, setValores] = useState(() =>
    Object.fromEntries(campos.map((c) => [c.id, inicial[c.id] ?? vacio(c)])),
  );

  return {
    campos,
    valores,
    cambiar: (id, valor) => setValores((v) => ({ ...v, [id]: valor })),
    fijar: (nuevos) => setValores((v) => ({ ...v, ...nuevos })),
  };
}
