# Zancada (calzado)

Ruta: `/demos/calzado`. Portada de campaña, regla de tallas, categorías, destacados, catálogo con buscador y filtros, detalle, bolsa de pedido, guía de tallas, preguntas y contacto. No hay pagos en línea.

La bolsa se guarda en el navegador de cada persona (`localStorage`) y no se vacía sola al enviar el pedido. Los filtros se guardan en la dirección, por ejemplo `/demos/calzado?categoria=mujer&talla=36&tipo=bota&q=cafe`.

La investigación en la que se basa está en [`docs/investigacion-calzado.md`](../../../docs/investigacion-calzado.md).

## Calculadora de talla

En la guía de tallas, la persona desliza o escribe el largo de su pie y ve la talla, el dibujo medido y cuántos modelos hay; un botón deja el catálogo filtrado. En la ventana de cada producto, "¿Cuál es mi talla?" abre la misma calculadora y deja la talla elegida.

- **Medidas:** `largos` en [`textos.js`](textos.js). De ahí salen la calculadora y las tablas. Son de ejemplo: un negocio real debe usar la tabla de su proveedor.
- **Cómo se calcula:** la talla más pequeña cuyo largo alcanza para el pie ([`utils/tallas.js`](utils/tallas.js)). Si va justa, sugiere la siguiente.
- **Carga:** se descarga aparte, solo al acercarse a la guía o al pedir ayuda en un producto.

## Personalizar

- **Negocio, productos y filtros:** [`datos.js`](datos.js). Al inicio del catálogo se explica cada campo.
- **Textos, pasos, guía de tallas y preguntas:** [`textos.js`](textos.js). Los textos y medidas son de ejemplo.
- **Fotos:** `public/calzado/fotos/`, con el `id` del producto. Nombres y medidas en [`docs/guia-fotos-calzado.md`](../../../docs/guia-fotos-calzado.md).
- **Colores y letra:** [`tema.css`](tema.css). La letra se importa en [`secciones.jsx`](secciones.jsx).
- **Orden de las secciones:** [`secciones.jsx`](secciones.jsx).
- **Ícono:** `public/calzado/favicon.svg`.

La regla de tallas tiene sentido para calzado, no para cualquier negocio.

## Movimiento

La personalidad y las animaciones están descritas en la skill [`calzado-vivo`](../../../../.claude/skills/calzado-vivo/SKILL.md). Las curvas y los `@keyframes` viven en [`tema.css`](tema.css); lo que necesita JavaScript (transición al filtrar y salto a la bolsa), en [`utils/movimiento.js`](utils/movimiento.js). Si el celular pide reducir movimiento, nada se anima.
