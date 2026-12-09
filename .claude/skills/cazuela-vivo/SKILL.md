---
name: cazuela-vivo
description: Personalidad y animaciones de Cazuela, la demo de restaurante y cafetería del portafolio (portafolio-demos/src/demos/restaurante). Úsala al crear, cambiar o revisar el movimiento, el tono, las fotos o la identidad de esa demo, o cuando se pida que el restaurante "se sienta vivo". Se usa junto con diseno-demos.
---

# Cazuela: todo llega servido a la mesa

Skill propia de Alan Puruncajas. Prioridad: lo que Alan pida, luego `diseno-demos`, luego esta skill y al final las de terceros. Sigue el método de `calzado-vivo`, con movimientos propios.

## Personalidad

- **Idea:** servir. Los platos llegan, se asientan en la mesa y la mesa se llena de gente.
- **Voz:** cálida y de casa, de "tú", como quien te recibe en la puerta de la cocina. Frases cortas.
- **Elementos protagonistas:** "Arma tu almuerzo" (el plato visto desde arriba, que se sirve mientras eliges) y la mesa de la reserva, donde aparecen las sillas según las personas. La carta sigue siendo texto real, como hoja impresa.
- **Colores:** crema de maíz (fondo), barro cocido (acción), azafrán (acento), verde ají y carbón. Formas con esquinas poco redondeadas, como un plato de barro.
- **Letra:** Alfa Slab One para títulos y precios grandes; texto con la fuente del sistema. Un solo archivo de fuente.
- **Fotos:** la cazuela de la portada, seis platos y tres ambientes, creadas con IA y rotuladas así en el aviso de la demo. El plato de "Arma tu almuerzo" y la mesa de la reserva son dibujos porque tienen muchas combinaciones. Prompts y proceso en `portafolio-demos/docs/guia-fotos-restaurante.md`.

## Catálogo de movimientos

| Momento | Qué pasa | Cómo |
|---|---|---|
| Llega la portada | La última palabra del título se desliza como un plato por la mesa y se asienta; sobre la cazuela suben tres hilos de vapor, una sola vez | `@keyframes` con `translate` y `opacity` |
| Elige en "Arma tu almuerzo" | La pieza elegida se sirve: baja sobre el plato y se asienta; la anterior ya no está | `@keyframes`; React vuelve a montar la pieza al cambiar la opción |
| Cambia el número de personas | Las sillas aparecen alrededor de la mesa, una tras otra; en terraza se abre la sombrilla | `@keyframes` con retraso por silla |
| Elige un día para reservar | Sus horas llegan de lado, como la bandeja de la carta; el resto del selector queda quieto | `@keyframes` con `translate` y `opacity`; React vuelve a montar las horas al cambiar el día |
| Baja por la carta | Cada momento del día entra de lado, como una bandeja que se desliza | `animation-timeline: view()`; sin soporte, ya está en su lugar |
| Apunta o toca la foto de un plato | El plato gira un poco, como cuando lo acomodan en la mesa | `rotate` y `scale`; solo con puntero fino |
| Presiona un botón | Se hunde como una cuchara en la sopa | `scale` |

Un movimiento nuevo debe caber en esta tabla o reemplazar uno. No usar las huellas ni el rebote de Zancada, el balanceo ni la cortina de Vaivén, ni el leudado, el corte ni el chorreo de Hornada.

## Reglas

Las mismas medidas, prohibiciones y comprobaciones de `calzado-vivo`:

- Movimiento solo dentro de `@media (prefers-reduced-motion: no-preference)`; en JavaScript, preguntar antes con `conMovimiento()`.
- Sin bucles, sin librerías de animación y sin `transition: all`.
- Solo `transform`, `translate`, `scale`, `rotate` y `opacity`.
- La foto principal de la portada nunca parte de `opacity: 0`.
- Sin movimiento, el plato, la mesa y la carta dicen exactamente lo mismo.
- JavaScript hasta 100 KB y CSS hasta 15 KB comprimidos.
- La fluidez solo se afirma si se vio en un teléfono real.
