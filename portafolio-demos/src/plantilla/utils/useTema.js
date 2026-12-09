import { useLayoutEffect } from 'react';

// Activa el tema de la demo y actualiza título, descripción, color del navegador e ícono.
export function useTema({ tema, titulo, descripcion, color, icono }) {
  useLayoutEffect(() => {
    const raiz = document.documentElement;
    const cambios = [
      ['meta[name="description"]', 'content', descripcion],
      ['meta[name="theme-color"]', 'content', color],
      ['link[rel="icon"]', 'href', icono],
    ];
    const restauraciones = cambios.map(([selector, atributo, valor]) => {
      const elemento = document.querySelector(selector);
      if (!elemento || !valor) return () => {};
      const previo = elemento.getAttribute(atributo);
      elemento.setAttribute(atributo, valor);
      return () => elemento.setAttribute(atributo, previo);
    });
    const tituloPrevio = document.title;
    if (tema) raiz.dataset.tema = tema;
    if (titulo) document.title = titulo;

    return () => {
      delete raiz.dataset.tema;
      document.title = tituloPrevio;
      restauraciones.forEach((restaurar) => restaurar());
    };
  }, [tema, titulo, descripcion, color, icono]);
}
