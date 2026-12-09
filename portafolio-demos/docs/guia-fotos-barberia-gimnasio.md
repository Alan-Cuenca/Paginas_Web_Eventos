# Fotos de Hierro y Navaja (demo de barbería y gimnasio)

Son 4 fotos del local generadas con IA en Gemini: dos de la barbería y dos del gimnasio. Se muestran en la sección «Así es el puesto» (área barbería) y «Así es la sala» (área gimnasio). Si un área no tiene ninguna foto, su sección no aparece. No son un local ni un equipo reales ni de ninguna marca, y la demo lo avisa en su franja superior y en el texto de cada sección.

Antes de usar imágenes generadas para un negocio real, revisa las condiciones vigentes del generador y de tu plan: aquí no se verificaron. Google además marca de forma invisible las imágenes de Gemini. Para un cliente, lo correcto es fotografiar **su** local: una foto de IA no muestra el lugar al que la persona va a llegar.

## Qué no se genera

- **Retratos de los barberos.** «Quién corta» sigue con las iniciales.
- **Personas entrenando, cuerpos ni antes y después.** La demo no promete resultados de cuerpo.
- **Cortes de pelo en una cabeza.** Nada de clientes ni de resultados.

## Cómo se preparan

| Foto | Archivo en `public/barberia-gimnasio/fotos/` | Medidas y peso |
|---|---|---|
| El puesto | `barberia-puesto.webp` | 960 × 720, hasta 90 KB |
| Las herramientas | `barberia-herramientas.webp` | 960 × 720, hasta 90 KB |
| Peso libre | `gimnasio-pesas.webp` | 960 × 720, hasta 90 KB |
| La barra | `gimnasio-barra.webp` | 960 × 720, hasta 90 KB |

- Los originales van en `fotos-originales/barberia-gimnasio/`, una carpeta que no se sube al repositorio.
- Se generan en un mismo chat para que se vean del mismo local, y se revisa cada imagen antes de guardarla: sin texto legible, sin logos ni marcas, sin personas.
- Se recortan a 4:3 y se convierten a WebP.

## Textos usados

Se escriben en inglés porque suele dar resultados más precisos. Paleta común: cemento gris, negro y toques de naranja de señal `#FF5A1F`, luz natural fuerte de ventana. Un local de barrio, firme y limpio.

### 1. El puesto (`barberia-puesto`)

```text
Generate an image. Photorealistic interior photo, 4:3 horizontal aspect ratio: a small neighborhood barbershop station. A classic black leather barber chair in front of a large mirror on a raw concrete-gray wall, a narrow black shelf under the mirror with a few plain unlabeled bottles, one orange (#FF5A1F) accent on a towel folded on the shelf, dark wood floor, natural window light from the left. Firm, clean and tidy. Empty shop, no people. No text, no readable labels, no logos, no brand names, no signs, no posters, no watermark. Realistic, natural, slightly imperfect.
```

### 2. Las herramientas (`barberia-herramientas`)

```text
Same barbershop and same visual style as the previous image. Generate an image. Photorealistic close-up photo, 4:3 horizontal aspect ratio: barber tools laid out neatly on a black towel on a dark wood shelf: a pair of steel scissors, a black comb, a cordless hair clipper and a soft brush, with one folded orange (#FF5A1F) towel at the edge. Three-quarter view from slightly above, soft natural window light from the left, one gentle shadow, shallow depth of field, blurred mirror behind. Clean and calm. No people, no hands, no text, no logos, no brand names, no engravings, no watermark.
```

### 3. Peso libre (`gimnasio-pesas`)

```text
Generate an image. Photorealistic interior photo, 4:3 horizontal aspect ratio: a small neighborhood gym free-weights area. A rack of black hex dumbbells arranged by size, two flat benches, black rubber floor, raw concrete-gray walls with one orange (#FF5A1F) painted stripe, a tall window with strong natural daylight from the left. Firm, clean and tidy. Empty gym, no people. No text, no numbers readable, no logos, no brand names, no posters, no mirrors showing people, no watermark. Realistic, natural, slightly imperfect.
```

### 4. La barra (`gimnasio-barra`)

```text
Same gym and same visual style as the previous image. Generate an image. Photorealistic interior photo, 4:3 horizontal aspect ratio: a barbell loaded with black plates resting in a steel squat rack, a chalk bowl on a wooden box beside it, black rubber floor, concrete-gray wall with one orange (#FF5A1F) accent, natural window light from the left. Firm, clean and tidy. Empty gym, no people. No text, no readable markings on the plates, no logos, no brand names, no posters, no watermark. Realistic, natural, slightly imperfect.
```
