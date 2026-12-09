# Fotos de Cazuela (demo de restaurante y cafetería)

Las 10 fotos se generan con IA en Gemini (diciembre de 2026): la cazuela de la portada, seis platos y tres ambientes. No son platos ni locales reales ni de ninguna marca. La demo lo avisa en su franja superior.

Antes de usar imágenes generadas para un negocio real, revisa las condiciones vigentes del generador y de tu plan: aquí no se verificaron. Google además marca de forma invisible las imágenes de Gemini. Para un cliente, lo correcto es fotografiar **sus** platos y su local: una foto de IA no muestra lo que la persona va a recibir.

El plato de "Arma tu almuerzo" y la mesa de la reserva son dibujos: tienen muchas combinaciones.

## Cómo se preparan

| Foto | Archivo en `public/restaurante/fotos/` | Medidas y peso |
|---|---|---|
| Portada | `cazuela.webp` | 960 × 960, hasta 180 KB |
| Platos (6) | `<id>.webp` | 720 × 720, hasta 75 KB |
| Ambientes (3) | `salon.webp`, `terraza.webp`, `cafe.webp` | 960 × 720, hasta 90 KB |

- Los originales van en `fotos-originales/restaurante/`, una carpeta que no se sube al repositorio.
- Se generan una por una y se revisa cada imagen antes de guardarla: sin texto legible, sin logos, sin personas.
- Mientras falte una foto, la demo muestra un dibujo.

## Textos usados

Se escriben en inglés porque suele dar resultados más precisos. Fondo común de los platos: lino color crema `#F1E2BE`, luz de ventana desde la izquierda.

### 1. Cazuela de la portada (`cazuela`)

```text
Generate an image. Photorealistic food photo, square 1:1 aspect ratio: a rustic unglazed terracotta clay pot (cazuela) with two handles, uncovered, filled with a steaming Ecuadorian chicken stew with potatoes and fresh herbs, a plain wooden spoon resting beside it, on a light wooden table with a folded plain linen napkin. Thin natural steam rising. Seamless warm cream (#F1E2BE) backdrop, soft window light from the left, one gentle shadow, three-quarter view from slightly above, the whole subject centered and completely visible with a clear margin around, filling about 70% of the frame. Appetizing, realistic homemade texture, small natural imperfections. No people, no hands, no text, no logos, no brand packaging, no watermark.
```

### 2. Seco de pollo (`seco`)

```text
Generate an image. Photorealistic food photo, square 1:1 aspect ratio: a plain unbranded white ceramic plate with Ecuadorian chicken stew (seco de pollo) with a juicy chicken leg in rich brown sauce, yellow rice and fried sweet plantain slices. Seamless warm cream (#F1E2BE) backdrop and tabletop, soft window light from the left, one gentle shadow, three-quarter view from slightly above, the whole plate centered and completely visible with a clear margin around, filling about 70% of the frame. Appetizing, realistic homemade texture. No people, no hands, no text, no logos, no watermark.
```

### 3. Trucha a la plancha (`trucha`)

```text
Generate an image. Photorealistic food photo, square 1:1 aspect ratio: a plain unbranded white ceramic plate with a whole grilled trout with golden skin and a lemon wedge, crispy golden potatoes and a small fresh salad. Seamless warm cream (#F1E2BE) backdrop and tabletop, soft window light from the left, one gentle shadow, three-quarter view from slightly above, the whole plate centered and completely visible with a clear margin around, filling about 70% of the frame. Appetizing, realistic texture. No people, no hands, no text, no logos, no watermark.
```

### 4. Locro de papa (`locro`)

```text
Generate an image. Photorealistic food photo, square 1:1 aspect ratio: a plain unbranded terracotta bowl of creamy yellow Ecuadorian potato soup (locro de papa) topped with avocado slices, crumbled fresh white cheese and chopped herbs, a wooden spoon beside it. Seamless warm cream (#F1E2BE) backdrop and tabletop, soft window light from the left, one gentle shadow, three-quarter view from slightly above, the whole bowl centered and completely visible with a clear margin around, filling about 70% of the frame. Appetizing, realistic homemade texture. No people, no hands, no text, no logos, no watermark.
```

### 5. Tigrillo con queso (`tigrillo`)

```text
Generate an image. Photorealistic food photo, square 1:1 aspect ratio: a plain unbranded white ceramic plate with Ecuadorian tigrillo breakfast: mashed green plantain mixed with scrambled egg and fresh white cheese, topped with chopped chives, a cup of black coffee at the edge of the plate. Seamless warm cream (#F1E2BE) backdrop and tabletop, soft window light from the left, one gentle shadow, three-quarter view from slightly above, the whole plate centered and completely visible with a clear margin around, filling about 70% of the frame. Appetizing, realistic homemade texture. No people, no hands, no text, no logos, no watermark.
```

### 6. Capuchino (`capuchino`)

```text
Generate an image. Photorealistic coffee photo, square 1:1 aspect ratio: a plain unbranded white ceramic cup and saucer with a cappuccino with simple latte art, a small spoon on the saucer. Seamless warm cream (#F1E2BE) backdrop and tabletop, soft window light from the left, one gentle shadow, three-quarter view from slightly above, the whole cup centered and completely visible with a clear margin around, filling about 70% of the frame. Realistic texture. No people, no hands, no text, no logos, no brand cup, no watermark.
```

### 7. Torta de choclo (`choclo`)

```text
Generate an image. Photorealistic food photo, square 1:1 aspect ratio: a plain unbranded white ceramic plate with a slice of golden Ecuadorian fresh-corn cake (torta de choclo) with a soft crumb, a few corn kernels beside it and a small dusting of sugar. Seamless warm cream (#F1E2BE) backdrop and tabletop, soft window light from the left, one gentle shadow, three-quarter view from slightly above, the whole plate centered and completely visible with a clear margin around, filling about 70% of the frame. Appetizing, realistic homemade texture. No people, no hands, no text, no logos, no watermark.
```

### 8. Salón (`salon`)

```text
Generate an image. Photorealistic interior photo, 4:3 horizontal aspect ratio: a small cozy family restaurant dining room with light wood tables and simple chairs, a few green potted plants, warm window light from the left, terracotta pots on a shelf. Empty room, no people, no signs, no menus, no readable text, no logos, no watermark. Natural, welcoming, realistic.
```

### 9. Terraza (`terraza`)

```text
Generate an image. Photorealistic photo, 4:3 horizontal aspect ratio: a small restaurant terrace with light wood tables and chairs, potted plants, a string of plain warm bulbs overhead, and green Andean hills softly blurred in the background, morning light. Empty terrace, no people, no signs, no readable text, no logos, no watermark. Natural, welcoming, realistic.
```

### 10. Café (`cafe`)

```text
Generate an image. Photorealistic photo, 4:3 horizontal aspect ratio: a small coffee corner in a family restaurant, a light wooden counter with a plain unbranded espresso machine, a pour-over coffee set, white cups and a small bread basket under a linen cloth, warm window light from the left. No people, no readable text, no logos, no brand names, no watermark. Natural, welcoming, realistic.
```
