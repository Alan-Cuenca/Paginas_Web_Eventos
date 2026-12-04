# Fotos de Vaivén (demo de ropa)

Las 18 fotos de la demo se generaron con IA en Gemini (diciembre de 2026): 9 prendas puestas y las mismas 9 colgadas. Las modelos **no son personas reales** y la ropa no es de ninguna marca. La demo lo avisa en su franja superior.

Antes de usar imágenes generadas para un negocio real, revisa las condiciones vigentes del generador y de tu plan: aquí no se verificaron. Google además marca de forma invisible las imágenes de Gemini. Para un cliente, lo correcto es fotografiar **sus** prendas: una foto de IA no muestra la prenda que la persona va a recibir.

## Cómo se prepararon

| Archivo | Original | Final en `public/ropa/fotos/` |
|---|---|---|
| Puesta | JPG vertical, fondo rosa de estudio | `<id>.webp`, 750 × 1000, hasta 70 KB |
| En la percha | JPG vertical, fondo verde plano | `<id>-percha.webp`, 440 × 700, sin fondo, hasta 45 KB |

- Los originales están en `fotos-originales/ropa/`, una carpeta que no se sube al repositorio.
- En las fotos en percha se quitó el verde, se limpió el reflejo del borde y se recortó. El gancho queda arriba y al centro, para que calce con el tubo, y todas comparten la escala.
- La foto en percha pedida en el mismo chat de la modelo a veces salía con piernas o piso en el borde del archivo descargado, aunque la vista previa se veía limpia. Seis se repitieron en chats nuevos. Por eso algún detalle puede no coincidir entre la foto puesta y la colgada.

## Textos usados

Se escriben en inglés porque suele dar resultados más precisos.

### 1. Vestido Solsticio (`vestido-solsticio`)

Puesta (`vestido-solsticio.jpg`):

```text
Generate an image. Photorealistic fashion catalog photo, 3:4 vertical aspect ratio. A Latin American woman in her late twenties with dark wavy hair, an adult model, wearing a sleeveless cherry red (#B3123F) dress with a fitted bodice and a wide flowing skirt to just below the knee, with plain nude flat sandals. Full body, mid-twirl so the skirt swings, relaxed smile. Seamless plain warm pale pink studio background (#EFD3D9) with a soft floor shadow, soft diffused window light from the left. Original unbranded clothing. Anatomically correct hands and face. No logos, no text, no watermark.
```

En la percha (`vestido-solsticio-percha.jpg`), en un chat nuevo:

```text
Generate an image. Photorealistic product photo, 3:4 vertical aspect ratio: a sleeveless cherry red (#B3123F) dress with a round neckline, a fitted bodice, a waist seam and a wide flowing skirt to just below the knee, hanging on a simple light wooden hanger with a thin metal hook, front view, perfectly straight and centered, the whole hanger hook and the whole dress visible with a clear margin around. The entire background, from the very top edge to the very bottom edge, is one flat solid pure chroma key green (#00FF00), completely uniform, with no floor, no horizon, no shadow. Even soft front light. No person, no mannequin, no feet, no shoes, no logos, no text, no watermark.
```

### 2. Blusa Garúa (`blusa-garua`)

Puesta (`blusa-garua.jpg`):

```text
Generate an image. Photorealistic fashion catalog photo, 3:4 vertical aspect ratio. A Latin American woman in her thirties with a short black bob, an adult model, wearing a light loose sky blue (#8FB4CF) button-up blouse with long sleeves, with plain ivory trousers. Framed from the head to mid thigh, turning slightly, calm expression. Seamless plain warm pale pink studio background (#EFD3D9) with a soft floor shadow, soft diffused window light from the left. Original unbranded clothing. Anatomically correct hands and face. No logos, no text, no watermark.
```

En la percha (`blusa-garua-percha.jpg`), en un chat nuevo:

```text
Generate an image. Photorealistic product photo, 3:4 vertical aspect ratio: a light loose sky blue (#8FB4CF) button-up blouse with a pointed collar, long sleeves and small tonal buttons, hanging on a simple light wooden hanger with a thin metal hook, front view, perfectly straight and centered, the whole hanger hook and the whole blouse visible with a clear margin around. The entire background, from the very top edge to the very bottom edge, is one flat solid pure chroma key green (#00FF00), completely uniform, with no floor, no horizon, no shadow. Even soft front light. No person, no mannequin, no trousers, no logos, no text, no watermark.
```

### 3. Blazer Nocturno (`blazer-nocturno`)

Puesta (`blazer-nocturno.jpg`):

```text
Generate an image. Photorealistic fashion catalog photo, 3:4 vertical aspect ratio. An Afro-Ecuadorian woman in her thirties with natural curly hair, an adult model, wearing a straight-cut deep wine (#5C1636) blazer with a marked lapel, hip length, over a plain ivory top and plain dark trousers. Framed from the head to the knees, walking one step, confident. Seamless plain warm pale pink studio background (#EFD3D9) with a soft floor shadow, soft diffused window light from the left. Original unbranded clothing. Anatomically correct hands and face. No logos, no text, no watermark.
```

En la percha (`blazer-nocturno-percha.jpg`), en un chat nuevo:

```text
Generate an image. Photorealistic product photo, 3:4 vertical aspect ratio: a straight-cut deep wine (#5C1636) women's blazer with a marked notched lapel and flap pockets, hip length, hanging on a simple light wooden hanger with a thin metal hook, front view, perfectly straight and centered, the whole hanger hook and the whole blazer visible with a clear margin around. The entire background, from the very top edge to the very bottom edge, is one flat solid pure chroma key green (#00FF00), completely uniform, with no floor, no horizon, no shadow. Even soft front light. No person, no mannequin, no trousers, no logos, no labels, no text, no watermark.
```

### 4. Falda Remolino (`falda-remolino`)

Puesta (`falda-remolino.jpg`):

```text
Generate an image. Photorealistic fashion catalog photo, 3:4 vertical aspect ratio. A Latin American woman in her twenties with long straight brown hair, an adult model, wearing a mustard (#C4902C) pleated midi skirt with a firm waistband, a plain tucked-in ivory t-shirt and plain brown flats. Full body, spinning gently so the pleats open. Seamless plain warm pale pink studio background (#EFD3D9) with a soft floor shadow, soft diffused window light from the left. Original unbranded clothing. Anatomically correct hands and face. No logos, no text, no watermark.
```

En la percha (`falda-remolino-percha.jpg`), en un chat nuevo:

```text
Generate an image. Photorealistic product photo, 3:4 vertical aspect ratio: a mustard (#C4902C) pleated midi skirt with a firm waistband, hanging by its waistband on a simple light wooden clip hanger with a thin metal hook, front view, perfectly straight and centered, the whole hanger hook and the whole skirt visible with a clear margin around. The entire background, from the very top edge to the very bottom edge, is one flat solid pure chroma key green (#00FF00), completely uniform, with no floor, no horizon, no shadow. Even soft front light. No person, no mannequin, no feet, no shoes, no logos, no text, no watermark.
```

### 5. Suéter Neblina (`sueter-neblina`)

Puesta (`sueter-neblina.jpg`):

```text
Generate an image. Photorealistic fashion catalog photo, 3:4 vertical aspect ratio. A Latin American woman in her forties with shoulder length dark hair with a few grey strands, an adult model, wearing a soft chunky ivory (#F3EAD9) knit sweater with ribbed cuffs, relaxed fit, with plain straight blue jeans. Framed from the head to the knees, hugging herself lightly, warm smile. Seamless plain warm pale pink studio background (#EFD3D9) with a soft floor shadow, soft diffused window light from the left. Original unbranded clothing. Anatomically correct hands and face. No logos, no text, no watermark.
```

En la percha (`sueter-neblina-percha.jpg`), escrito en el mismo chat de la foto puesta:

```text
Generate an image of exactly the same sweater, without the model. Photorealistic product photo, 3:4 vertical aspect ratio: the chunky ivory knit sweater hanging on a simple light wooden hanger with a thin metal hook, front view, perfectly straight and centered, the whole hanger hook and the whole garment visible with a small margin around. The background is one flat solid pure chroma key green (#00FF00), completely uniform, with no shadow, no wall texture, no floor. Even soft front light. No person, no mannequin, no logos, no labels, no text, no watermark.
```

### 6. Pantalón Mirador (`pantalon-mirador`)

Puesta (`pantalon-mirador.jpg`):

```text
Generate an image. Photorealistic fashion catalog photo, 3:4 vertical aspect ratio. A Latin American woman in her late twenties with a high ponytail, an adult model, wearing high-waisted straight-leg olive (#6F7038) trousers to the ankle, a plain fitted ivory top and plain tan flat shoes. Full body, one hand in a pocket, mid step. Seamless plain warm pale pink studio background (#EFD3D9) with a soft floor shadow, soft diffused window light from the left. Original unbranded clothing. Anatomically correct hands and face. No logos, no text, no watermark.
```

En la percha (`pantalon-mirador-percha.jpg`), en un chat nuevo:

```text
Generate an image. Photorealistic product photo, 3:4 vertical aspect ratio: high-waisted straight-leg olive (#6F7038) women's trousers to the ankle, hanging full length by the waistband on a simple light wooden clip hanger with a thin metal hook, front view, perfectly straight and centered, the whole hanger hook and the whole trousers including both hems visible with a clear margin around. The entire background, from the very top edge to the very bottom edge, is one flat solid pure chroma key green (#00FF00), completely uniform, with no floor, no horizon, no shadow. Even soft front light. No person, no mannequin, no feet, no shoes, no logos, no labels, no text, no watermark.
```

### 7. Bolso Cántaro (`bolso-cantaro`)

Puesta (`bolso-cantaro.jpg`):

```text
Generate an image. Photorealistic fashion catalog photo, 3:4 vertical aspect ratio. A Latin American woman in her twenties with dark hair in a low bun, an adult model, wearing a medium camel (#A9744A) leather shoulder bag with a front flap and a wide strap, over a plain ivory shirt dress. Framed from the shoulders to mid thigh, the bag large and sharp, hand resting on the strap. Seamless plain warm pale pink studio background (#EFD3D9) with a soft floor shadow, soft diffused window light from the left. Original unbranded design. Anatomically correct hands and face. No logos, no metal brand plate, no text, no watermark.
```

En la percha (`bolso-cantaro-percha.jpg`), escrito en el mismo chat de la foto puesta:

```text
Generate an image of exactly the same bag, without the model. Photorealistic product photo, 3:4 vertical aspect ratio: only the camel leather shoulder bag hanging by its strap from a small brass S-hook, front view, perfectly straight and centered, hook, strap and bag fully visible with a small margin around. The background is one flat solid pure chroma key green (#00FF00), completely uniform, with no shadow, no wall texture, no floor. Even soft front light. No person, no logos, no metal brand plate, no text, no watermark.
```

### 8. Vestido Verbena (`vestido-verbena`)

Puesta (`vestido-verbena.jpg`):

```text
Generate an image. Photorealistic fashion catalog photo, 3:4 vertical aspect ratio. A Latin American woman in her thirties with long black hair, an adult model, wearing an elegant mustard (#C4902C) party dress with short sleeves, a defined waist and a hem below the knee, with plain gold-tone flat sandals. Full body, graceful turn, laughing. Seamless plain warm pale pink studio background (#EFD3D9) with a soft floor shadow, soft diffused window light from the left. Original unbranded clothing. Anatomically correct hands and face. No logos, no text, no watermark.
```

En la percha (`vestido-verbena-percha.jpg`), en un chat nuevo:

```text
Generate an image. Photorealistic product photo, 3:4 vertical aspect ratio: an elegant mustard (#C4902C) party dress with a round neckline, short sleeves, soft pleats at the bodice, a defined waistband and a hem below the knee, hanging on a simple light wooden hanger with a thin metal hook, front view, perfectly straight and centered, the whole hanger hook and the whole dress visible with a clear margin around. The entire background, from the very top edge to the very bottom edge, is one flat solid pure chroma key green (#00FF00), completely uniform, with no floor, no horizon, no shadow. Even soft front light. No person, no mannequin, no feet, no shoes, no logos, no text, no watermark.
```

### 9. Blusa Alhelí (`blusa-alheli`)

Puesta (`blusa-alheli.jpg`):

```text
Generate an image. Photorealistic fashion catalog photo, 3:4 vertical aspect ratio. A Latin American woman in her twenties with short curly hair, an adult model, wearing a loose cherry red (#B3123F) blouse with wide short sleeves in a fresh light fabric, with plain white wide trousers. Framed from the head to mid thigh, one arm raised slightly, cheerful. Seamless plain warm pale pink studio background (#EFD3D9) with a soft floor shadow, soft diffused window light from the left. Original unbranded clothing. Anatomically correct hands and face. No logos, no text, no watermark.
```

En la percha (`blusa-alheli-percha.jpg`), escrito en el mismo chat de la foto puesta:

```text
Generate an image of exactly the same blouse, without the model. Photorealistic product photo, 3:4 vertical aspect ratio: the loose cherry red blouse with wide short sleeves hanging on a simple light wooden hanger with a thin metal hook, front view, perfectly straight and centered, the whole hanger hook and the whole garment visible with a small margin around. The background is one flat solid pure chroma key green (#00FF00), completely uniform, with no shadow, no wall texture, no floor. Even soft front light. No person, no mannequin, no logos, no labels, no text, no watermark.
```

## Lista de revisión

Mira cada imagen **ampliada y descargada**, no solo la vista previa.

- [ ] Sin logos, letras, etiquetas ni marcas visibles.
- [ ] Manos, cara, pies y proporciones se ven naturales. Solo personas adultas.
- [ ] La prenda coincide en color y forma entre las dos fotos.
- [ ] En la percha: gancho completo, prenda entera y centrada, fondo verde hasta los cuatro bordes.

## Qué no usar

- Fotos de internet, de otras tiendas o de marcas reales.
- Fotos de personas reales sin su permiso.
