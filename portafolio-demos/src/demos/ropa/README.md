# Alba Cereza (ropa y boutique)

Perchero deslizable, colección con filtros por categoría y talla, detalle con talla y color, probador con reserva y contacto. Los filtros se guardan en la dirección, por ejemplo `/ropa/?categoria=vestidos&talla=M`.

## Personalizar

- **Negocio, prendas y condiciones del probador:** [`datos.js`](datos.js). Las condiciones son de ejemplo.
- **Fotos (opcional):** `public/ropa/fotos/<id>.webp`, proporción 3:4, 600 × 800 px, máximo 80 KB. Reemplazan al dibujo en el catálogo y en el detalle del primer color; el perchero conserva los dibujos.
- **Colores y letra:** [`tema.css`](tema.css). La letra se importa en `main.jsx`.
- **Título y descripción:** `ropa/index.html`. Ícono: `public/ropa/favicon.svg`.
