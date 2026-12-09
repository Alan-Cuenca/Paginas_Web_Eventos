const estilos = {
  principal: 'bg-accion text-sobre-accion hover:bg-accion-hover active:bg-accion-hover',
  acento: 'bg-acento text-sobre-acento hover:brightness-95 active:brightness-95',
  borde: 'border-2 border-current hover:bg-current/10 active:bg-current/10',
};

// Aspecto común de los botones y enlaces de acción.
export const claseAccion = (estilo = 'principal') =>
  `flex min-h-12 items-center justify-center gap-2 rounded-control px-6 py-2 text-center font-bold ${estilos[estilo]}`;
