---
name: hierro-vivo
description: Personalidad y animaciones de Hierro y Navaja, la demo de barbería y gimnasio del portafolio (portafolio-demos/src/demos/barberia-gimnasio). Úsala al crear, cambiar o revisar el movimiento, el tono o la identidad de esa demo, o cuando se pida que la barbería y el gimnasio "se sientan vivos". Se usa junto con diseno-demos.
---

# Hierro y Navaja: corta o entrena, es la misma esquina

Skill propia de Alan Puruncajas. Prioridad: lo que Alan pida, luego `diseno-demos`, luego esta skill y al final las de terceros. Sigue el método de `calzado-vivo`, con movimientos propios.

## Personalidad

- **Idea:** un solo local con dos oficios. Cada uno hace su gesto: la tijera corta y la pesa se levanta. Nada más se mueve.
- **Voz:** seca y directa, de "tú", frases cortas en imperativo ("Corta o entrena", "Aparta tu turno"). Sin bromas ni frases de motivación. En el gimnasio no hay promesas de resultados ni de cuerpo.
- **Elemento protagonista:** las dos mitades de la portada. Al elegir un área, su dibujo hace el gesto de su oficio, una sola vez.
- **Colores:** cemento, negro y naranja de señal con texto negro. Esquinas casi rectas (0,25 rem).
- **Letra:** Archivo Black para títulos y números; texto con la fuente del sistema.
- **Dos horarios:** la barbería y el gimnasio no abren igual. `negocio.semana` es la del gimnasio y `semanaBarberia` la de la barbería. El turno de la barbería elige día y hora juntos con el selector de franjas (`plantilla/SelectorFranjas.jsx`) a partir de `semanaBarberia`; la tabla de horarios cambia con el área.
- **Sin testimonios inventados:** las reseñas siguen rotuladas «de ejemplo».

## Catálogo de movimientos

| Momento | Qué pasa | Cómo |
|---|---|---|
| Elige Barbería (y al llegar, que es la mitad que viene elegida) | La tijera se cierra dos veces | Dos piezas con `rotate` alrededor del eje de la tijera, 700 ms, solo cuando el radio está marcado |
| Elige Gimnasio | La pesa sube unos 12 px, se sostiene un instante y baja | `translate` en la pesa, 800 ms, solo cuando el radio está marcado |
| Llega a la pantalla un plan del gimnasio | Los discos de la barra se arman uno tras otro: uno, dos o tres por lado según el plan | `scale` y `opacity` atados a `view-timeline` de la tarjeta; sin soporte, el dibujo ya está completo |
| Elige un día para el turno | Sus horas asoman desde abajo, de golpe | `@keyframes` con `translate` y `opacity`; React vuelve a montar las horas al cambiar el día |

Un movimiento nuevo debe caber en esta tabla o reemplazar uno. No usar los de otras demos: las huellas y el rebote de Zancada, el balanceo y la cortina de Vaivén, el leudado, el corte y el chorreo de Hornada, lo servido, las sillas y la bandeja de Cazuela, ni los tres tiempos y el trazo de Dental Alisio. Todo frena con `--firme` (arranca y frena rápido) y no rebota.

## Reglas

Las mismas medidas, prohibiciones y comprobaciones de `calzado-vivo`:

- Movimiento solo dentro de `@media (prefers-reduced-motion: no-preference)`; en JavaScript, preguntar antes con `conMovimiento()`.
- Sin bucles, sin librerías de animación y sin `transition: all`.
- Solo `transform`, `translate`, `scale`, `rotate` y `opacity`.
- Sin movimiento, la portada, los planes y las horas dicen exactamente lo mismo y los dibujos quedan completos.
- El título y las dos mitades de la portada nunca parten de `opacity: 0`.
- JavaScript hasta 100 KB y CSS hasta 15 KB comprimidos.
- La fluidez solo se afirma si se vio en un teléfono real.
