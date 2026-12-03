# Calzado Demo

Portada de campaña, regla de tallas, categorías, destacados, catálogo con buscador y filtros, detalle, bolsa de pedido, guía de tallas, preguntas y contacto. No hay pagos en línea.

La bolsa se guarda en el navegador de cada persona (`localStorage`) y no se vacía sola al enviar el pedido. Los filtros se guardan en la dirección, por ejemplo `/calzado/?categoria=mujer&talla=36&tipo=bota&q=cafe`.

## Personalizar

- **Negocio, productos, pasos, guía de tallas y preguntas:** [`datos.js`](datos.js). Al inicio del catálogo se explica cada campo. Los textos y medidas son de ejemplo.
- **Fotos:** `public/calzado/fotos/`, con el `id` del producto. Nombres y medidas en [`docs/guia-fotos-calzado.md`](../../../docs/guia-fotos-calzado.md).
- **Colores y letra:** [`tema.css`](tema.css). La letra se importa en `main.jsx`.
- **"Sobre nosotros":** `componentes/Nosotros.jsx`.
- **Título y descripción:** `calzado/index.html`. Ícono: `public/calzado/favicon.svg`.
- **Aviso de demostración del pie:** `src/plantilla/Pie.jsx` (es común a las demos). Para un cliente real, quítalo en su copia del proyecto.

La regla de tallas tiene sentido para calzado, no para cualquier negocio.
