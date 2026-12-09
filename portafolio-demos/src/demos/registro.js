import { lazy } from 'react';

// Cada carpeta de src/demos con ficha.js y secciones.jsx es una demo. No hay que registrarla aquí.
const fichas = import.meta.glob('./*/ficha.js', { eager: true, import: 'default' });
// Las secciones se cargan solo cuando se abre la demo.
const paginas = import.meta.glob('./*/secciones.jsx');

export const demos = Object.entries(fichas)
  .map(([ruta, ficha]) => {
    const slug = ruta.split('/')[1];
    return { ...ficha, slug, ruta: `/demos/${slug}`, Pagina: lazy(paginas[`./${slug}/secciones.jsx`]) };
  })
  .sort((a, b) => a.orden - b.orden);
