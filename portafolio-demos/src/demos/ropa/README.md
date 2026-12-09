# Vaivén (ropa y boutique)

Ruta: `/demos/ropa`. Perchero que se mece como portada, colección con filtros por categoría y talla, cada prenda puesta y en su percha, bolsa de pedido por WhatsApp, reserva del probador, guía de tallas, preguntas, horario y mapa. No hay pagos en línea.

La investigación en la que se basa está en [`docs/investigacion-ropa.md`](../../../docs/investigacion-ropa.md).

## Personalizar

- **Negocio, horario, prendas y filtros:** [`datos.js`](datos.js).
- **Textos, probador, guía de tallas y preguntas:** [`textos.js`](textos.js). Condiciones y medidas son de ejemplo.
- **Fotos:** en `public/ropa/fotos/`. `<id>.webp` es la prenda puesta (750 × 1000) y `<id>-percha.webp` la prenda colgada, sin fondo, con el gancho arriba y al centro (440 × 700). Se muestran en el primer color; al elegir otro se avisa. Sin foto se ve un dibujo. Las actuales son de IA: prompts y proceso en [`docs/guia-fotos-ropa.md`](../../../docs/guia-fotos-ropa.md).
- **Aviso:** con fotos reales del cliente, cambia o vacía `negocio.aviso`.
- **Colores, letra y movimiento:** [`tema.css`](tema.css). La letra se importa en [`secciones.jsx`](secciones.jsx).
- **Ícono:** `public/ropa/favicon.svg`.

## Movimiento

Las prendas caen sobre el tubo, se mecen al deslizar el perchero o al tocarlas, la cortina del probador se abre con cada foto, la prenda se dobla al caer en la bolsa y un telón se corre al llegar a la sección del probador. En la colección, la foto apuntada con el mouse sobresale con sombra, sin mecerse, y muestra la prenda en su percha; en el celular esa vista está dentro de la ventana de la prenda. Con "reducir movimiento" activado, nada de esto se mueve.

El carácter y las reglas están en [`.claude/skills/vaiven-vivo`](../../../../.claude/skills/vaiven-vivo/SKILL.md). El resorte del perchero está en [`utils/movimiento.js`](utils/movimiento.js).

El telón depende de las animaciones por desplazamiento de CSS: en navegadores que no las tienen, la sección se ve abierta.
