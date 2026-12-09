# Fotos de Dental Alisio (demo de clínica dental)

Son 3 fotos del consultorio generadas con IA en Gemini: sala de espera, consultorio e instrumentos. Se muestran en la sección «Conoce el consultorio antes de ir», que es el «te lo mostramos» de la clínica. Sin ninguna foto, esa sección no aparece. No son un local ni un equipo reales ni de ninguna marca, y la demo lo avisa en su franja superior y en el texto de la sección.

Antes de usar imágenes generadas para un negocio real, revisa las condiciones vigentes del generador y de tu plan: aquí no se verificaron. Google además marca de forma invisible las imágenes de Gemini. Para una clínica real, lo correcto es fotografiar **su** consultorio: una foto de IA no muestra el lugar al que la persona va a llegar.

## Qué no se genera

- **Retratos del equipo.** «Quién te atiende» sigue con las iniciales. Una cara inventada con el título «Od.» parece un profesional real; en salud es mejor no sugerirlo, aunque la demo avise.
- **Bocas, dientes o tratamientos.** Nada de antes y después ni de resultados: la demo no promete ninguno.
- **Pacientes ni niños.** Menos aún en un consultorio.

## Cómo se preparan

| Foto | Archivo en `public/clinica-dental/fotos/` | Medidas y peso |
|---|---|---|
| Sala de espera | `sala-espera.webp` | 960 × 720, hasta 90 KB |
| Consultorio | `consultorio.webp` | 960 × 720, hasta 90 KB |
| Instrumentos | `instrumentos.webp` | 960 × 720, hasta 90 KB |

- Los originales van en `fotos-originales/clinica-dental/` (PNG, JPG o WebP, en la mayor resolución que dé el generador), una carpeta que no se sube al repositorio.
- Se genera una imagen a la vez y se revisa antes de guardarla: sin texto legible, sin logos, sin marcas en los equipos, sin personas, sin sangre.
- Empieza por el **consultorio** y adjúntalo como referencia de estilo en las otras dos, para que se vean del mismo lugar.
- Después se recortan a 4:3, se convierten a WebP y se ponen en la página. Esa parte la hace Claude.

## Textos usados

Se escriben en inglés porque suele dar resultados más precisos. Paleta común: blanco, azul verdoso `#0F6E75` y toques de durazno `#FFCDB8`, luz natural de ventana. Un consultorio amable y claro, no de catálogo médico frío.

### 1. Consultorio (`consultorio`)

```text
Generate an image. Photorealistic interior photo, 4:3 horizontal aspect ratio: a small bright and welcoming dental treatment room seen from the doorway. A modern neutral white dental chair with a plain overhead lamp, a clean light countertop with closed cabinets, one small potted plant, a window with soft natural daylight from the left. Walls in white and soft teal (#0F6E75) with a few small peach (#FFCDB8) touches. Calm, friendly and tidy, not cold or clinical. Empty room, no people. No text, no readable labels, no logos, no brand names on the equipment, no screens with content, no posters, no watermark. Realistic, natural, slightly imperfect.
```

### 2. Sala de espera (`sala-espera`)

```text
Generate an image. Photorealistic interior photo, 4:3 horizontal aspect ratio: a small calm waiting room of a dental clinic. A light wood bench with two soft peach (#FFCDB8) cushions, a low round table with a glass of water and a few plain magazines turned so no text shows, a potted plant, a soft teal (#0F6E75) accent wall, a window with soft natural daylight from the left. Welcoming and tidy. Empty room, no people. No text, no readable signs, no logos, no brand names, no posters, no watermark. Realistic, natural, slightly imperfect.
```

### 3. Instrumentos (`instrumentos`)

```text
Generate an image. Photorealistic close-up photo, 4:3 horizontal aspect ratio: a neat stainless steel tray on a light countertop with a few basic dental instruments laid out side by side on a folded soft teal (#0F6E75) cloth: a small dental mirror, a dental probe and a pair of tweezers, next to a plain white paper cup and a small plastic bowl. Three-quarter view from slightly above, soft natural window light from the left, one gentle shadow, shallow depth of field, blurred bright room behind. Clean and calm, not scary. No people, no hands, no teeth, no blood, no text, no logos, no brand names, no engravings, no watermark.
```
