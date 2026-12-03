# Alba Cereza (ropa y boutique)

Ruta: `/demos/ropa`. Perchero deslizable como portada, colección con filtros por categoría y talla, detalle con tallas y colores, bolsa de pedido por WhatsApp, reserva del probador, guía de tallas, preguntas, horario y mapa. No hay pagos en línea.

La investigación en la que se basa está en [`docs/investigacion-ropa.md`](../../../docs/investigacion-ropa.md). Para un cliente real hacen falta fotos de las prendas puestas.

## Personalizar

- **Negocio, horario, prendas y filtros:** [`datos.js`](datos.js).
- **Textos, probador, guía de tallas y preguntas:** [`textos.js`](textos.js). Condiciones y medidas son de ejemplo.
- **Fotos:** `public/ropa/fotos/<id>.webp`, en proporción 3:4. Se muestran en el primer color de la prenda; los demás siguen con dibujo.
- **Colores y letra:** [`tema.css`](tema.css). La letra se importa en [`secciones.jsx`](secciones.jsx).
- **Ícono:** `public/ropa/favicon.svg`.
