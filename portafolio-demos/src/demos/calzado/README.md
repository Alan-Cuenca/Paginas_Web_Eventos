# Calzado Demo

Ruta: `/demos/calzado`. Portada de campaña, regla de tallas, categorías, destacados, catálogo con buscador y filtros, detalle, bolsa de pedido, guía de tallas, preguntas y contacto. No hay pagos en línea.

La bolsa se guarda en el navegador de cada persona (`localStorage`) y no se vacía sola al enviar el pedido. Los filtros se guardan en la dirección, por ejemplo `/demos/calzado?categoria=mujer&talla=36&tipo=bota&q=cafe`.

La investigación en la que se basa está en [`docs/investigacion-calzado.md`](../../../docs/investigacion-calzado.md).

## Personalizar

- **Negocio, productos y filtros:** [`datos.js`](datos.js). Al inicio del catálogo se explica cada campo.
- **Textos, pasos, guía de tallas y preguntas:** [`textos.js`](textos.js). Los textos y medidas son de ejemplo.
- **Fotos:** `public/calzado/fotos/`, con el `id` del producto. Nombres y medidas en [`docs/guia-fotos-calzado.md`](../../../docs/guia-fotos-calzado.md).
- **Colores y letra:** [`tema.css`](tema.css). La letra se importa en [`secciones.jsx`](secciones.jsx).
- **Orden de las secciones:** [`secciones.jsx`](secciones.jsx).
- **Ícono:** `public/calzado/favicon.svg`.

La regla de tallas tiene sentido para calzado, no para cualquier negocio.
