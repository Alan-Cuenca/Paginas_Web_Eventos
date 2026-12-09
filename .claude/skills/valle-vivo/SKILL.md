---
name: valle-vivo
description: Personalidad y animaciones de Valle Luciérnaga, la demo de eventos y hospedaje del portafolio (portafolio-demos/src/demos/eventos-hospedaje). Úsala al crear, cambiar o revisar el movimiento, el tono, la galería o la identidad de esa demo, o cuando se pida que el valle "se sienta vivo". Se usa junto con diseno-demos.
---

# Valle Luciérnaga: celebra mientras cae la tarde

Skill propia de Alan Puruncajas. Prioridad: lo que Alan pida, luego `diseno-demos`, luego esta skill y al final las de terceros. Sigue el método de `calzado-vivo`, con movimientos propios.

## Personalidad

- **Idea:** un lugar que se enciende al caer la tarde. La página llega con el valle todavía claro y, mientras la miras, se prende.
- **Voz:** cálida y pausada, de "tú", sin prisa ni frases de catálogo. Habla de la hora del día, de la luz y de quedarse a dormir. No promete disponibilidad ni cobra: dice "dinos el día y cuántos son".
- **Elemento protagonista:** la portada del valle, que pasa una sola vez de tarde a noche: baja el sol, se encienden las ventanas de la casona y los focos del valle. Después queda todo encendido.
- **Colores:** índigo, lila y ámbar de atardecer andino. Esquinas de 1,25 rem en las tarjetas.
- **Letra:** Marcellus para títulos; texto con la fuente del sistema.
- **Fotos:** cada lugar de la galería muestra su foto de ejemplo si existe y, si no, su dibujo. Con un cliente real, fotos propias (ver README).
- **Sin invenciones:** tarifas, condiciones y reseñas son "de ejemplo".

## Catálogo de movimientos

| Momento | Qué pasa | Cómo |
|---|---|---|
| Llega la portada | El sol baja unas 50 unidades detrás del monte, y luego se encienden las tres ventanas de la casona y los nueve focos, uno tras otro | `translate` en el sol; `opacity` en las ventanas; `opacity` y `scale` en los focos; todo con retrasos escalonados y una sola pasada |
| Abre un lugar de la galería | El lugar crece, la penumbra se apaga y su texto asoma | `flex-grow` en el lugar (única propiedad de diseño animada de la demo, porque es lo que abre el lugar), `opacity` en la penumbra, `translate` y `opacity` en el texto. Sin movimiento, abre de una vez |
| Se abre un lugar de la galería | Siete luciérnagas se encienden una tras otra y titilan tres veces; luego quedan encendidas | `scale` y `opacity` para encender; `opacity` y `translate` con seis medias vueltas (no infinito) |

Un movimiento nuevo debe caber en esta tabla o reemplazar uno. No usar los de otras demos: las huellas y el rebote de Zancada, el balanceo y la cortina de Vaivén, el leudado, el corte y el chorreo de Hornada, lo servido, las sillas y la bandeja de Cazuela, los tres tiempos y el trazo de Dental Alisio, ni la tijera, la pesa y los discos de Hierro y Navaja. Todo frena al final y nada rebota.

## Reglas

Las mismas medidas, prohibiciones y comprobaciones de `calzado-vivo`:

- Movimiento solo dentro de `@media (prefers-reduced-motion: no-preference)`; en JavaScript, preguntar antes con `conMovimiento()`.
- Sin bucles infinitos, sin librerías de animación y sin `transition: all`. Las luciérnagas titilan un número fijo de veces.
- Solo `transform`, `translate`, `scale`, `rotate` y `opacity` (con la excepción de `flex-grow` en la galería, anotada arriba).
- Sin movimiento, el valle se ve encendido y completo: sol en su sitio, ventanas y focos prendidos.
- El título y el formulario de la portada nunca parten de `opacity: 0`; solo se anima el dibujo.
- JavaScript hasta 100 KB y CSS hasta 15 KB comprimidos.
- La fluidez solo se afirma si se vio en un teléfono real.
