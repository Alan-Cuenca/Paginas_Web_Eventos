# Miga Lunera (pastelería y panadería)

Ruta: `/demos/pasteleria`. Pastel que se arma en pantalla (tamaño, sabor, cobertura, dedicatoria, alergias y fecha) con precio estimado, vitrina por categorías con pedido de un toque, tiempos y anticipo, horarios y horneadas, preguntas y mapa. No hay pagos en línea.

La investigación en la que se basa está en [`docs/investigacion-pasteleria.md`](../../../docs/investigacion-pasteleria.md).

## Personalizar

- **Negocio, tamaños, sabores, precios, campos del encargo y vitrina:** [`datos.js`](datos.js).
- **Textos, anticipo, horneadas y preguntas:** [`textos.js`](textos.js). Las condiciones y lo dicho sobre alérgenos son de ejemplo: el negocio debe escribir lo suyo.
- **Fotos de la vitrina:** `public/pasteleria/fotos/<id>.webp`, cuadradas.
- **Colores y letra:** [`tema.css`](tema.css). La letra se importa en [`secciones.jsx`](secciones.jsx).
- **Ícono:** `public/pasteleria/favicon.svg`.
