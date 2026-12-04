---
name: hornada-vivo
description: Personalidad y animaciones de Hornada, la demo de pastelería y panadería del portafolio (portafolio-demos/src/demos/pasteleria). Úsala al crear, cambiar o revisar el movimiento, el tono, las fotos o la identidad de esa demo, o cuando se pida que la pastelería "se sienta viva". Se usa junto con diseno-demos.
---

# Hornada: todo sube como en el horno

Skill propia de Alan Puruncajas. Prioridad: lo que Alan pida, luego `diseno-demos`, luego esta skill y al final las de terceros. Sigue el método de `calzado-vivo`, con movimientos propios.

## Personalidad

- **Idea:** hornear. Las cosas caen en su molde, se asientan, suben y chorrean.
- **Voz:** golosa y de confianza, de "tú", como quien despacha en la panadería del barrio.
- **Elemento protagonista:** el pastel que se arma. La vitrina acompaña.
- **Colores:** pistacho, cacao, frambuesa y mantequilla. Formas redondas.
- **Letra:** Shrikhand para títulos y precios del armador; texto con la fuente del sistema. Un solo archivo de fuente.
- **Fotos:** cada producto entero y por dentro, creadas con IA y rotuladas así en el aviso de la demo. El pastel que se arma sigue siendo dibujo porque tiene 48 combinaciones. Prompts y proceso en `portafolio-demos/docs/guia-fotos-pasteleria.md`.

## Catálogo de movimientos

| Momento | Qué pasa | Cómo |
|---|---|---|
| Llega la portada | La última palabra del título leuda, los pisos del pastel caen y se apilan, y al final cae la cereza | `@keyframes` con `translate` y `scale` |
| Cambia el tamaño o la cobertura | El pastel se arma de nuevo; la cobertura chorrea desde arriba | `@keyframes`; React vuelve a montar la pieza |
| Cambia el sabor | El pastel se infla un momento, como recién horneado | Web Animations API |
| La dedicatoria | Se escribe letra por letra, como con manga | un `span` por letra; el texto completo queda para el lector de pantalla |
| Baja por la vitrina | Cada producto sube y crece al aparecer, como saliendo del horno | `animation-timeline: view()`; sin soporte, ya está en su lugar |
| Apunta o toca una foto | La tarjeta sobresale y un corte de cuchillo descubre cómo es por dentro | `translate`; con mouse al apuntar, en celular al tocar |
| Presiona un botón | Se aplasta como masa | `scale` |

Un movimiento nuevo debe caber en esta tabla o reemplazar uno. No usar las huellas ni el rebote de Zancada, ni el balanceo ni la cortina de Vaivén. En las fotos del catálogo nada se mece (pedido de Alan).

## Reglas

Las mismas medidas, prohibiciones y comprobaciones de `calzado-vivo`:

- Movimiento solo dentro de `@media (prefers-reduced-motion: no-preference)`; en JavaScript, preguntar antes con `conMovimiento()`.
- Sin bucles, sin librerías de animación y sin `transition: all`.
- Solo `transform`, `translate`, `scale`, `rotate` y `opacity`.
- La foto por dentro se pide recién cuando alguien se acerca a la tarjeta, para no gastar datos.
- El corte se puede hacer con teclado y el botón dice siempre lo que va a pasar.
- JavaScript hasta 100 KB y CSS hasta 15 KB comprimidos.
- La fluidez solo se afirma si se vio en un teléfono real.
