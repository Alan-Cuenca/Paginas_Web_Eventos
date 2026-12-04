---
name: vaiven-vivo
description: Personalidad y animaciones de Vaivén, la demo de ropa del portafolio (portafolio-demos/src/demos/ropa). Úsala al crear, cambiar o revisar el movimiento, el tono, las fotos o la identidad de esa demo, o cuando se pida que la boutique "se sienta viva". Se usa junto con diseno-demos.
---

# Vaivén: la ropa se mece

Skill propia de Alan Puruncajas. Prioridad: lo que Alan pida, luego `diseno-demos`, luego esta skill y al final las de terceros. Sigue el método de `calzado-vivo`, con movimientos propios.

## Personalidad

- **Idea:** el balanceo de una prenda colgada. Todo cuelga, se mece y vuelve a su sitio.
- **Voz:** curada y cercana, de "tú", como quien atiende en la boutique.
- **Elemento protagonista:** el perchero. Lo demás acompaña.
- **Colores:** rosa polvo, vino, cereza y latón (el tubo). Esquinas rectas.
- **Letra:** Bodoni Moda 500, recta y cursiva. La cursiva solo en la palabra que se mece en la portada. Dos archivos de fuente, no más.
- **Fotos:** creadas con IA y rotuladas así en el aviso de la demo. Prompts y proceso en `portafolio-demos/docs/guia-fotos-ropa.md`.

## Catálogo de movimientos

| Momento | Qué pasa | Cómo |
|---|---|---|
| Llega la portada | Las prendas caen sobre el tubo una tras otra y se mecen hasta quedar quietas | `@keyframes` y un resorte con `requestAnimationFrame` |
| Desliza el perchero | Las prendas se quedan atrás por inercia y vuelven | resorte según la velocidad del desplazamiento |
| Toca o apunta una prenda | En el perchero se mece desde el gancho y la etiqueta la sigue. En la colección la foto sobresale con sombra y da paso a la prenda en su percha: ahí no se mece (pedido de Alan) | `@keyframes` y transición; `hover` solo con puntero fino |
| Abre una prenda o cambia de vista | Se abre la cortina del probador | `translate` |
| Agrega a la bolsa | La prenda se dobla, cae en la bolsa y la bolsa se columpia | Web Animations API |
| Llega al probador | El telón se corre a medida que la persona baja | `view-timeline`; sin soporte, no hay telón |
| Cambia un filtro | Las prendas se reacomodan | View Transitions |

Un movimiento nuevo debe caber en esta tabla o reemplazar uno. No usar las huellas ni el rebote de Zancada.

## Reglas

Las mismas medidas, prohibiciones y comprobaciones de `calzado-vivo`:

- Movimiento solo dentro de `@media (prefers-reduced-motion: no-preference)`; en JavaScript, preguntar antes con `conMovimiento()`.
- Sin bucles, sin librerías de animación y sin `transition: all`.
- Solo `transform`, `translate`, `scale`, `rotate` y `opacity`.
- Las fotos del perchero son lo primero que se ve: nunca parten transparentes.
- El telón nunca tapa el elemento con foco.
- JavaScript hasta 100 KB y CSS hasta 15 KB comprimidos.
- La fluidez solo se afirma si se vio en un teléfono real.
