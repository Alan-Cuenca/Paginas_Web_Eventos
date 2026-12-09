# Fotos de Hornada (demo de pastelería y panadería)

Las 18 fotos de la vitrina se generaron con IA en Gemini (diciembre de 2026): 9 productos enteros y los mismos 9 por dentro. No son productos reales ni de ninguna marca. La demo lo avisa en su franja superior.

Antes de usar imágenes generadas para un negocio real, revisa las condiciones vigentes del generador y de tu plan: aquí no se verificaron. Google además marca de forma invisible las imágenes de Gemini. Para un cliente, lo correcto es fotografiar **sus** productos: una foto de IA no muestra lo que la persona va a recibir.

El pastel de "Arma tu pastel" sigue siendo un dibujo: tiene 48 combinaciones de tamaño, sabor y cobertura.

## Cómo se prepararon

| Archivo | Original | Final en `public/pasteleria/fotos/` |
|---|---|---|
| Entero | JPG cuadrado, fondo amarillo mantequilla | `<id>.webp`, 720 × 720, hasta 75 KB |
| Por dentro | El mismo fondo y luz | `<id>-dentro.webp`, 720 × 720, hasta 75 KB |

- Las 18 finales pesan 545 KB en total y la mayor 45 KB. La foto por dentro solo se pide cuando alguien se acerca a la tarjeta.
- Los originales están en `fotos-originales/pasteleria/`, una carpeta que no se sube al repositorio.
- Cada pareja debe verse como el mismo producto. En las tortas, "por dentro" es la torta con un corte abierto.
- En las galletas y los alfajores la foto por dentro se hizo aparte: cambian el empaque y algún detalle de la decoración.
- Si Gemini responde con un error y se reintenta en el mismo chat, conviene revisar el archivo descargado: en las galletas bajaba la imagen anterior aunque en pantalla se veía la nueva.

## Textos usados

Se escriben en inglés porque suele dar resultados más precisos.

### 1. Rollos de canela (`rollos-canela`)

Entero (`rollos-canela.jpg`):

```text
Generate an image. Photorealistic bakery product photo, square 1:1 aspect ratio: a plain unbranded kraft paper box, open, holding four fluffy cinnamon rolls with white glaze, arranged two by two. Seamless soft butter yellow (#FCE7A6) backdrop and tabletop, warm soft window light from the left, one gentle shadow, three-quarter view from slightly above, the whole subject centered and completely visible with a clear margin around, filling about 70% of the frame. Appetizing, realistic homemade bakery texture, small natural imperfections. No people, no hands, no text, no logos, no brand packaging, no watermark.
```

Por dentro (`rollos-canela-dentro.jpg`), en el mismo chat:

```text
Generate an image with exactly the same backdrop, light and camera angle, square 1:1 aspect ratio: a single one of those cinnamon rolls pulled partly open, showing the cinnamon swirl and the soft fluffy crumb inside. The subject centered and completely visible with a clear margin around. No people, no hands, no text, no watermark.
```

### 2. Pan de yema (`pan-yema`)

Entero (`pan-yema.jpg`):

```text
Generate an image. Photorealistic bakery product photo, square 1:1 aspect ratio: eight small soft golden Ecuadorian egg yolk bread rolls in a plain unbranded kraft paper bag lying open, a few rolls spilling out. Seamless soft butter yellow (#FCE7A6) backdrop and tabletop, warm soft window light from the left, one gentle shadow, three-quarter view from slightly above, the whole subject centered and completely visible with a clear margin around, filling about 70% of the frame. Appetizing, realistic homemade bakery texture, small natural imperfections. No people, no hands, no text, no logos, no brand packaging, no watermark.
```

Por dentro (`pan-yema-dentro.jpg`), en el mismo chat, con otro texto porque Gemini rechazó el primero:

```text
Generate an image. Photorealistic bakery photo, square 1:1: one of the golden egg bread rolls broken into two halves so the soft yellow crumb is visible, on the same butter yellow backdrop with the same light. No people, no hands, no text.
```

### 3. Torta Nube de limón (`torta-limon`)

Entero (`torta-limon.jpg`):

```text
Generate an image. Photorealistic bakery product photo, square 1:1 aspect ratio: a whole round lemon cake covered in soft cloud-like swirls of pale yellow lemon cream, with thin lemon slices on top, on a plain white cake stand. Seamless soft butter yellow (#FCE7A6) backdrop and tabletop, warm soft window light from the left, one gentle shadow, three-quarter view from slightly above, the whole subject centered and completely visible with a clear margin around, filling about 70% of the frame. Appetizing, realistic homemade bakery texture, small natural imperfections. No people, no hands, no text, no logos, no brand packaging, no watermark.
```

Por dentro (`torta-limon-dentro.jpg`), en el mismo chat:

```text
Generate an image with exactly the same backdrop, light and camera angle, square 1:1 aspect ratio: the same cake with one slice cut out and standing in front of it, showing the soft sponge layers and the lemon cream filling. The subject centered and completely visible with a clear margin around. No people, no hands, no text, no watermark.
```

### 4. Torta Selva de mora (`torta-mora`)

Entero (`torta-mora.jpg`):

```text
Generate an image. Photorealistic bakery product photo, square 1:1 aspect ratio: a whole round chocolate cake with a deep purple blackberry frosting and fresh blackberries on top, on a plain white cake stand. Seamless soft butter yellow (#FCE7A6) backdrop and tabletop, warm soft window light from the left, one gentle shadow, three-quarter view from slightly above, the whole subject centered and completely visible with a clear margin around, filling about 70% of the frame. Appetizing, realistic homemade bakery texture, small natural imperfections. No people, no hands, no text, no logos, no brand packaging, no watermark.
```

Por dentro (`torta-mora-dentro.jpg`), en el mismo chat:

```text
Generate an image with exactly the same backdrop, light and camera angle, square 1:1 aspect ratio: the same cake with one slice cut out and standing in front of it, showing the moist chocolate layers and the blackberry filling. The subject centered and completely visible with a clear margin around. No people, no hands, no text, no watermark.
```

### 5. Pie de maracuyá (`pie-maracuya`)

Entero (`pie-maracuya.jpg`):

```text
Generate an image. Photorealistic bakery product photo, square 1:1 aspect ratio: a whole passion fruit pie with a crisp golden crust and a glossy orange-yellow passion fruit filling with a few black seeds, on a plain white plate. Seamless soft butter yellow (#FCE7A6) backdrop and tabletop, warm soft window light from the left, one gentle shadow, three-quarter view from slightly above, the whole subject centered and completely visible with a clear margin around, filling about 70% of the frame. Appetizing, realistic homemade bakery texture, small natural imperfections. No people, no hands, no text, no logos, no brand packaging, no watermark.
```

Por dentro (`pie-maracuya-dentro.jpg`), en el mismo chat:

```text
Generate an image with exactly the same backdrop, light and camera angle, square 1:1 aspect ratio: a single slice of that passion fruit pie on a small plain white plate, showing the crumbly base and the thick creamy filling. The subject centered and completely visible with a clear margin around. No people, no hands, no text, no watermark.
```

### 6. Cupcakes surtidos (`cupcakes-surtidos`)

Entero (`cupcakes-surtidos.jpg`):

```text
Generate an image. Photorealistic bakery product photo, square 1:1 aspect ratio: six cupcakes in an open plain unbranded white bakery box, three flavors, two with pink raspberry whipped cream, two with vanilla cream and two with chocolate cream. Seamless soft butter yellow (#FCE7A6) backdrop and tabletop, warm soft window light from the left, one gentle shadow, three-quarter view from slightly above, the whole subject centered and completely visible with a clear margin around, filling about 70% of the frame. Appetizing, realistic homemade bakery texture, small natural imperfections. No people, no hands, no text, no logos, no brand packaging, no watermark.
```

Por dentro (`cupcakes-surtidos-dentro.jpg`), en el mismo chat:

```text
Generate an image with exactly the same backdrop, light and camera angle, square 1:1 aspect ratio: a single one of those cupcakes with pink cream cut in half vertically, the two halves side by side, showing the soft crumb and a fruit filling. The subject centered and completely visible with a clear margin around. No people, no hands, no text, no watermark.
```

### 7. Cupcakes de fiesta (`cupcakes-fiesta`)

Entero (`cupcakes-fiesta.jpg`):

```text
Generate an image. Photorealistic bakery product photo, square 1:1 aspect ratio: twelve party cupcakes in an open plain unbranded white bakery box, decorated with pistachio green, raspberry pink and butter yellow buttercream swirls and colorful sprinkles. Seamless soft butter yellow (#FCE7A6) backdrop and tabletop, warm soft window light from the left, one gentle shadow, three-quarter view from slightly above, the whole subject centered and completely visible with a clear margin around, filling about 70% of the frame. Appetizing, realistic homemade bakery texture, small natural imperfections. No people, no hands, no text, no logos, no brand packaging, no watermark.
```

Por dentro (`cupcakes-fiesta-dentro.jpg`), en el mismo chat:

```text
Generate an image with exactly the same backdrop, light and camera angle, square 1:1 aspect ratio: a single one of those party cupcakes cut in half vertically, the two halves side by side, showing the confetti sponge crumb and the buttercream swirl. The subject centered and completely visible with a clear margin around. No people, no hands, no text, no watermark.
```

### 8. Galletas Luna (`galletas-luna`)

Entero (`galletas-luna.jpg`):

```text
Generate an image. Photorealistic bakery product photo, square 1:1 aspect ratio: twelve crescent moon shaped butter cookies, hand decorated with smooth white and pale pink icing and tiny dots, arranged on a sheet of plain parchment paper. Seamless soft butter yellow (#FCE7A6) backdrop and tabletop, warm soft window light from the left, one gentle shadow, three-quarter view from slightly above, the whole subject centered and completely visible with a clear margin around, filling about 70% of the frame. Appetizing, realistic homemade bakery texture, small natural imperfections. No people, no hands, no text, no logos, no brand packaging, no watermark.
```

Por dentro (`galletas-luna-dentro.jpg`), en un chat nuevo:

```text
Generate an image. Photorealistic bakery product photo, square 1:1 aspect ratio: three pieces on plain parchment paper, seen from above at a slight angle: one whole thin C-shaped crescent moon butter cookie with pale pink icing and tiny white dots, and next to it the two separate halves of a second identical crescent cookie with white icing, snapped apart in the middle, showing the sandy golden crumb inside, with a few crumbs between them. Seamless soft butter yellow (#FCE7A6) backdrop and tabletop, warm soft window light from the left, one gentle shadow. Everything centered and completely visible with a clear margin around. No people, no hands, no text, no logos, no watermark.
```

### 9. Alfajores de la casa (`alfajores`)

Entero (`alfajores.jpg`):

```text
Generate an image. Photorealistic bakery product photo, square 1:1 aspect ratio: eight alfajores, round shortbread sandwich cookies filled with thick caramel dulce de leche with their edges rolled in shredded coconut, in an open plain unbranded kraft box. Seamless soft butter yellow (#FCE7A6) backdrop and tabletop, warm soft window light from the left, one gentle shadow, three-quarter view from slightly above, the whole subject centered and completely visible with a clear margin around, filling about 70% of the frame. Appetizing, realistic homemade bakery texture, small natural imperfections. No people, no hands, no text, no logos, no brand packaging, no watermark.
```

Por dentro (`alfajores-dentro.jpg`), en un chat nuevo:

```text
Generate an image. Photorealistic bakery product photo, square 1:1 aspect ratio: two alfajores, round shortbread sandwich cookies filled with thick caramel dulce de leche with their edges rolled in shredded coconut, one whole and one broken in half showing the creamy filling. Seamless soft butter yellow (#FCE7A6) backdrop and tabletop, warm soft window light from the left, one gentle shadow, three-quarter view from slightly above, the whole subject centered and completely visible with a clear margin around, filling about 60% of the frame. Appetizing, realistic homemade bakery texture, small natural imperfections. No people, no hands, no text, no logos, no brand packaging, no watermark.
```
