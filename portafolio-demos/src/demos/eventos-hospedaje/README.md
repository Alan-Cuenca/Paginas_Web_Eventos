# Valle Luciérnaga (eventos y hospedaje)

Ruta: `/demos/eventos-hospedaje`. Paisaje dibujado como portada con barra de cotización, paquetes con capacidad y precio de partida, habitaciones con tarifa, galería ampliable, cotización con extras y estimado referencial, reseñas rotuladas como ejemplo, condiciones y mapa. En celular hay una barra fija con cotizar, llamar y cómo llegar. No muestra disponibilidad real ni cobra.

La investigación en la que se basa está en [`docs/investigacion-eventos-hospedaje.md`](../../../docs/investigacion-eventos-hospedaje.md). En un cliente real hacen falta fotos propias de los espacios.

## Personalizar

- **Negocio, paquetes, habitaciones, galería, extras y cálculo del estimado:** [`datos.js`](datos.js).
- **Textos, condiciones y reseñas:** [`textos.js`](textos.js). Todo es de ejemplo.
- **Fotos en la galería:** en [`secciones.jsx`](secciones.jsx), cambia `arte` por una imagen propia guardada en `public/eventos-hospedaje/fotos/`.
- **Colores y letra:** [`tema.css`](tema.css). La letra se importa en [`secciones.jsx`](secciones.jsx).
- **Dibujos:** [`componentes/Paisaje.jsx`](componentes/Paisaje.jsx) y [`componentes/Escena.jsx`](componentes/Escena.jsx). **Ícono:** `public/eventos-hospedaje/favicon.svg`.
