# Fotos de Valle Luciérnaga (demo de eventos y hospedaje)

Son 5 fotos del lugar generadas con IA en Gemini, una por cada sitio de la galería «El lugar». Cada lugar usa su foto si existe `public/eventos-hospedaje/fotos/<id>.webp` y, si no, su dibujo. No son un lugar real ni de ninguna marca, y la demo lo avisa en su franja superior y en la intro de la galería.

Antes de usar imágenes generadas para un negocio real, revisa las condiciones vigentes del generador y de tu plan: aquí no se verificaron. Google además marca de forma invisible las imágenes de Gemini. Para un cliente, lo correcto es fotografiar **su** lugar: una foto de IA promete espacios que quizá no existan, y en un salón de bodas eso es engañar a quien reserva.

## Qué no se genera

- **Personas, novios, invitados ni familias.** Todos los espacios salen vacíos.
- **Carteles, letreros ni marcas.** Nada con texto legible.
- **Fuego con humo exagerado ni nada que parezca un anuncio.** La fogata es pequeña y controlada.

## Cómo se preparan

| Foto | Archivo en `public/eventos-hospedaje/fotos/` | Medidas y peso |
|---|---|---|
| El jardín con luces | `jardin.webp` | 960 × 720, hasta 80 KB |
| El salón de la casona | `salon.webp` | 960 × 720, hasta 80 KB |
| Fogata al anochecer | `fogata.webp` | 960 × 720, hasta 80 KB |
| La cabaña del estanque | `cabana.webp` | 960 × 720, hasta 80 KB |
| Desayuno en el corredor | `desayuno.webp` | 960 × 720, hasta 80 KB |

- Los originales van en `fotos-originales/eventos-hospedaje/`, una carpeta que no se sube al repositorio.
- Se generan en un mismo chat para que se vean del mismo valle, y se revisa cada imagen antes de guardarla: sin personas, sin texto legible, sin logos.
- Se recortan a 4:3 y se convierten a WebP. La galería las recorta de nuevo con `object-cover`, así que lo importante debe quedar al centro.

## Textos usados

Se escriben en inglés porque suele dar resultados más precisos. Atmósfera común: valle de la sierra ecuatoriana, hora azul con cielo índigo y lila, luz cálida ámbar de focos y ventanas. El desayuno es de mañana.

### 1. El jardín con luces (`jardin`)

```text
Generate an image. Photorealistic photo, 4:3 horizontal aspect ratio, taken at dusk during the blue hour: a garden event space in the Andean highlands of Ecuador. A white tent, long wooden tables with white linen and simple glassware, a string of warm amber festoon lights glowing overhead, a green lawn, eucalyptus and pine trees, a soft indigo and lilac twilight sky over distant mountains. Empty, no people. No text, no signs, no logos, no brand names, no watermark. Realistic, natural, slightly imperfect.
```

### 2. El salón de la casona (`salon`)

```text
Same venue and same visual style as the previous image. Generate an image. Photorealistic interior photo, 4:3 horizontal aspect ratio: the ballroom of an old country house in the Andes. Tall arched windows showing an indigo and lilac twilight, a warm wooden parquet floor, whitewashed walls with dark wooden beams, warm amber pendant lights, a few round tables with white cloths set for a party, plenty of open floor for dancing. Empty, no people. No text, no signs, no logos, no brand names, no watermark. Realistic, natural, slightly imperfect.
```

### 3. Fogata al anochecer (`fogata`)

```text
Same venue and same visual style as the previous images. Generate an image. Photorealistic photo, 4:3 horizontal aspect ratio, at nightfall: a small controlled campfire in a stone fire ring on the lawn, with tree-stump seats and folded wool blankets arranged in a circle around it, two clay mugs on one stump, the warm amber glow lighting the grass, a deep indigo sky with the first stars and dark mountain silhouettes. Empty, no people. No text, no signs, no logos, no brand names, no watermark. Realistic, natural, slightly imperfect.
```

### 4. La cabaña del estanque (`cabana`)

```text
Same venue and same visual style as the previous images. Generate an image. Photorealistic photo, 4:3 horizontal aspect ratio, at dusk: a small wooden cabin with a stone chimney and a little porch beside a still pond, warm amber light glowing in its windows, the pond reflecting the indigo and lilac sky, tall grass at the edge, a few pine trees and mountains behind. Empty, no people. No text, no signs, no logos, no brand names, no watermark. Realistic, natural, slightly imperfect.
```

### 5. Desayuno en el corredor (`desayuno`)

```text
Same venue and same visual style as the previous images, but in the morning. Generate an image. Photorealistic photo, 4:3 horizontal aspect ratio: a breakfast table on a covered wooden porch of a country house, with a basket of fresh bread, sliced fruit, a clay pot of coffee and two cups on white linen, a view of a green Andean valley with soft morning mist, warm early light. Empty, no people. No text, no signs, no logos, no brand names, no watermark. Realistic, natural, slightly imperfect.
```
