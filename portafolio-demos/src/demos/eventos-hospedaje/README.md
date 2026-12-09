# Valle Luciérnaga (eventos y hospedaje)

Ruta: `/demos/eventos-hospedaje`. Paisaje dibujado como portada, donde cae la tarde al llegar (baja el sol y se encienden las ventanas y los focos), con barra de cotización, paquetes con capacidad y precio de partida, habitaciones con tarifa, galería del valle de noche (al tocar un lugar se abre y se encienden sus luciérnagas, que titilan tres veces), cotización con extras y estimado referencial, reseñas rotuladas como ejemplo, condiciones y mapa. En celular hay una barra fija con cotizar, llamar y cómo llegar. No muestra disponibilidad real ni cobra.

La investigación en la que se basa está en [`docs/investigacion-eventos-hospedaje.md`](../../../docs/investigacion-eventos-hospedaje.md). En un cliente real hacen falta fotos propias de los espacios.

## Personalizar

- **Negocio, paquetes, habitaciones, galería, extras y cálculo del estimado:** [`datos.js`](datos.js).
- **Textos, condiciones y reseñas:** [`textos.js`](textos.js). Todo es de ejemplo.
- **Galería:** cada lugar está en `galeria` de [`datos.js`](datos.js), con `titulo`, `dato` (la línea corta de arriba, por ejemplo la capacidad) y `detalle`. Cada lugar muestra su foto si existe `public/eventos-hospedaje/fotos/<id>.webp` (WebP de 960 × 720 px y 80 KB como máximo, con el `id` del lugar) y, si no, su dibujo. También puedes agregar `foto: { src, ancho, alto, alt }` al lugar. Las 5 fotos de ejemplo son de Gemini y están explicadas en [`docs/guia-fotos-eventos-hospedaje.md`](../../../docs/guia-fotos-eventos-hospedaje.md); en un cliente real, usa fotos suyas. La galería está en [`componentes/GaleriaValle.jsx`](componentes/GaleriaValle.jsx) y su movimiento al final de [`tema.css`](tema.css); con 4 a 6 lugares se ve bien.
- **Colores y letra:** [`tema.css`](tema.css). La letra se importa en [`secciones.jsx`](secciones.jsx).
- **Movimiento:** en [`tema.css`](tema.css), solo con `prefers-reduced-motion: no-preference` y sin animaciones infinitas. Catálogo y reglas en la skill `valle-vivo`.
- **Dibujos:** [`componentes/Paisaje.jsx`](componentes/Paisaje.jsx) (el sol, las ventanas y los focos llevan las clases `sol-valle`, `ventana` y `foco`) y [`componentes/Escena.jsx`](componentes/Escena.jsx). **Ícono:** `public/eventos-hospedaje/favicon.svg`.
