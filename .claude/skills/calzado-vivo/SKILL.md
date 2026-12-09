---
name: calzado-vivo
description: Personalidad y animaciones de Zancada, la demo de calzado del portafolio (portafolio-demos/src/demos/calzado). Úsala al crear, cambiar o revisar el movimiento, el tono o la identidad de esa demo, o cuando se pida que la página de calzado "se sienta viva". También sirve como método para dar personalidad a las demás demos. Se usa junto con diseno-demos.
---

# Zancada: una tienda que camina

Skill propia de Alan Puruncajas. Prioridad: lo que Alan pida, luego `diseno-demos`, luego esta skill y al final las de terceros.

`diseno-demos` pide por defecto poco movimiento. Para Zancada, Alan pidió una página viva con carácter (diciembre de 2026): aquí hay más movimiento, siempre con las reglas de abajo.

## Personalidad

- **Idea:** todo se mueve como al caminar. Un paso, luego otro, y el pie se asienta.
- **Voz:** cercana y con ánimo, de "tú". Frases cortas con verbos de movimiento solo donde aporten.
- **Elemento protagonista:** la regla de tallas. Las huellas la acompañan; no compiten con ella.
- **Colores:** azul noche (tinta), amarillo (acento), coral `--color-chispa` solo en huellas y adornos sobre azul, blanco y niebla.
- **Letra:** Barlow Condensed. Títulos en cursiva 700 (inclinados, en marcha); tallas y precios en 600 recto. Dos archivos de fuente, no más.

## Antes de animar algo

1. ¿Responde a algo que hizo la persona, o es la única entrada de la portada? Si no es ninguna, no se anima.
2. ¿Qué explica? Respuesta al toque, de dónde viene o a dónde va algo, o un cambio de estado. "Se ve bonito" solo vale en momentos poco frecuentes.
3. ¿Se usa muchas veces seguidas (escribir, tabular)? Entonces nada, o casi nada.
4. ¿Alcanza con CSS? Orden: transición CSS, `@starting-style`, `@keyframes`, View Transitions, Web Animations API. Sin librerías de animación: el JavaScript comprimido debe seguir bajo 100 KB.

## Medidas del movimiento

Definidas en `tema.css`:

| Nombre | Curva | Para |
|---|---|---|
| `--salida` | `cubic-bezier(0.23, 1, 0.32, 1)` | Entradas y salidas |
| `--cajon` | `cubic-bezier(0.32, 0.72, 0, 1)` | Ventanas que suben |
| `--pisada` | resorte con `linear()`, un solo rebote corto | Talla elegida, tarjetas, bolsa |

| Acción | Duración |
|---|---|
| Presionar | 100 a 160 ms |
| Cambiar de estado | 150 a 300 ms |
| Abrir una ventana | 250 a 400 ms |
| Entrada de la portada, completa | menos de 1,5 s, una sola vez |
| Escalonado entre elementos | 30 a 90 ms |

## Catálogo de movimientos

| Momento | Qué pasa | Cómo |
|---|---|---|
| Llega la portada | El título entra palabra por palabra, como pasos; la foto se asienta; aparecen huellas | `@keyframes`, una vez |
| Elige talla | La talla pisa con rebote, deja una huella y la regla la centra; el conteo rueda | CSS y `scrollTo` suave |
| Toca o apunta un zapato | La foto se levanta y gira apenas, como al dar un paso | transición; `hover` solo con puntero fino |
| Cambia un filtro | Las tarjetas se reacomodan en lugar de saltar | View Transitions, si el navegador las tiene |
| Abre un producto | La ventana sube desde abajo; al cambiar color, la foto se funde | `@starting-style` y `@keyframes` |
| Agrega a la bolsa | Una copia de la foto salta a la bolsa y la bolsa rebota | Web Animations API |
| Lee cómo pedir | Las huellas avanzan de un paso al siguiente al desplazarse | `view-timeline`; sin soporte, se ven todas |
| Mide su pie | El pie se ajusta a la medida, la cinta de tallas camina hasta la suya y el número pisa con dos huellas. "Ver cómo se mide": apoyar, marcar y medir, una vez por toque | transición y `@keyframes` |

Un movimiento nuevo debe caber en esta tabla o reemplazar uno. Si todo se mueve, nada destaca.

## Nunca

- Animaciones en bucle o que se muevan solas más de 5 s sin un control para pausarlas.
- Entradas de "aparecer subiendo" en cada sección.
- `transition: all`, ni animar ancho, alto, márgenes o `top` y `left`. Solo `transform`, `translate`, `scale`, `rotate` y `opacity` (color en estados).
- `scale(0)` como punto de partida, ni curvas `ease-in` en la interfaz.
- Contenido que quede invisible si falla JavaScript o si el navegador no soporta la técnica.
- Partir de `opacity: 0` en la foto principal: retrasa la pintura más grande (LCP).
- Mover cosas al escribir en el buscador o al moverse con el teclado.

## Movimiento reducido

Todo el movimiento va dentro de `@media (prefers-reduced-motion: no-preference)`. En JavaScript se consulta `matchMedia` antes de animar. Sin movimiento, la página dice lo mismo: estados, colores, textos y avisos siguen igual.

## Comprobar

- [ ] `npm run build` y `npm run lint` sin errores.
- [ ] 375 px y 1280 px, sin desborde durante ni después de las animaciones.
- [ ] Con movimiento normal y reducido.
- [ ] Teclado: nada atrapa ni esconde el foco.
- [ ] Bolsa, filtros y pedido por WhatsApp siguen funcionando.
- [ ] JavaScript hasta 100 KB y CSS hasta 15 KB comprimidos.
- [ ] La fluidez solo se afirma si se vio en un teléfono real.

## Método para las demás demos

1. Encontrar el verbo del negocio (en calzado: caminar) y derivar de ahí el movimiento.
2. Elegir un protagonista que solo tenga sentido en ese rubro.
3. Escribir su tabla de movimientos antes de programar, con 5 a 7 filas.
4. No copiar las huellas ni el rebote: cada demo necesita los suyos.

## De dónde salen las ideas

Reglas escritas con palabras propias a partir de `frontend-design`, `apple-design` y `web-interface-guidelines` (en `.claude/skills/`) y de las skills `animate` y `review-animations` de [emilkowalski/skills](https://github.com/emilkowalski/skills) (licencia MIT, consultadas en diciembre de 2026, no instaladas). GSAP quedó fuera por peso.
