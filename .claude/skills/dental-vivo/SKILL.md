---
name: dental-vivo
description: Personalidad y animaciones de Dental Alisio, la demo de clínica dental del portafolio (portafolio-demos/src/demos/clinica-dental). Úsala al crear, cambiar o revisar el movimiento, el tono o la identidad de esa demo, o cuando se pida que la clínica "se sienta viva". Se usa junto con diseno-demos.
---

# Dental Alisio: te lo contamos, te lo mostramos, lo hacemos juntos

Skill propia de Alan Puruncajas. Prioridad: lo que Alan pida, luego `diseno-demos`, luego esta skill y al final las de terceros. Sigue el método de `calzado-vivo`, con movimientos propios.

## Personalidad

- **Idea:** explicar con calma. Nada se hace sin contarlo y mostrarlo antes, como se trabaja con los niños: primero se cuenta, luego se muestra y al final se hace.
- **Voz:** serena y cercana, de "tú", en plural cuando habla la clínica ("te lo contamos"). Frases cortas, sin tecnicismos. Nunca promete resultados ni dice "sin dolor"; lo que sí ofrece es poder parar ("levantas la mano y paramos").
- **Elemento protagonista:** "Cómo es", en cada servicio: tres tiempos (te lo contamos, te lo mostramos, lo hacemos juntos) con una barra por tiempo que se llena en orden. Las tres frases también están en la portada y ordenan la página.
- **Colores:** blanco, azul verdoso (acción), durazno (acento) y tinta azul oscuro. Esquinas redondeadas y mucho aire.
- **Letra:** Lexend para títulos; texto con la fuente del sistema. Un solo archivo de fuente.
- **Agenda:** día y hora en un solo selector de franjas (`plantilla/SelectorFranjas.jsx`), con horas que salen de `negocio.semana`, desde mañana. El mensaje de WhatsApp lleva "Día y hora".
- **Sin promesas médicas:** nada de testimonios inventados ni resultados garantizados. Cualquier condición es "de ejemplo".

## Catálogo de movimientos

| Momento | Qué pasa | Cómo |
|---|---|---|
| Llega la portada | Las tres frases ("Te lo contamos", "Te lo mostramos", "Lo hacemos juntos") llegan una tras otra, una sola vez | `@keyframes` con `translate` y `opacity`, con retraso por frase |
| Abre "Cómo es" en un servicio | Los tres tiempos se encienden en orden: la barra de cada uno se llena y su texto asoma; la flecha gira | `scale` en la barra, `translate` y `opacity` en el texto; el `ol` pasa de `hidden` a visible y eso reinicia la animación |
| Baja por "Cómo es tu primera cita" | El trazo que une los pasos se dibuja hacia abajo | `animation-timeline: view()`; sin soporte, el trazo ya está completo |
| Abre una pregunta | La respuesta se despliega con calma, sin saltos | `::details-content` con `block-size` e `interpolate-size`; sin soporte, se abre sin animar |
| Elige un día para agendar | Sus horas asoman desde abajo, sin rebote | `@keyframes` con `translate` y `opacity`; React vuelve a montar las horas al cambiar el día |

Un movimiento nuevo debe caber en esta tabla o reemplazar uno. No usar las huellas ni el rebote de Zancada, el balanceo ni la cortina de Vaivén, el leudado, el corte ni el chorreo de Hornada, ni lo servido, las sillas ni la bandeja de Cazuela. Todos los movimientos de esta demo frenan al final con `--calma` y no rebotan.

## Reglas

Las mismas medidas, prohibiciones y comprobaciones de `calzado-vivo`:

- Movimiento solo dentro de `@media (prefers-reduced-motion: no-preference)`; en JavaScript, preguntar antes con `conMovimiento()`.
- Sin bucles, sin librerías de animación y sin `transition: all`.
- Solo `transform`, `translate`, `scale`, `rotate` y `opacity`.
- Sin movimiento, "Cómo es", la primera cita y las horas dicen exactamente lo mismo.
- El contenido principal de la portada (título y formulario) nunca parte de `opacity: 0`.
- JavaScript hasta 100 KB y CSS hasta 15 KB comprimidos.
- La fluidez solo se afirma si se vio en un teléfono real.
