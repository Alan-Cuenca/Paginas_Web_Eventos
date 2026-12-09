# Cazuela (restaurante y cafetería)

Ruta: `/demos/restaurante`. Cocina de olla en Ambato. Estado "Abierto ahora" (hora de Ecuador), "Arma tu almuerzo" con un plato visto desde arriba que se sirve según lo que eliges, platos de la cocina con foto, carta en texto con precios por momentos del día, el lugar (salón, terraza y café), reserva con selector de día y hora por franjas y una mesa donde aparecen las sillas según las personas, preguntas, horarios y mapa. En celular hay una barra fija con reservar, carta, llamar y cómo llegar. No hay pagos ni reservas automáticas.

La personalidad y el movimiento están en la skill `cazuela-vivo` (`.claude/skills/cazuela-vivo`). La investigación en la que se basa está en [`docs/investigacion-restaurante.md`](../../../docs/investigacion-restaurante.md).

## Fotos

Las fotos son creadas con IA y están en `public/restaurante/fotos/` (`cazuela`, los platos destacados por su `id`, y `salon`, `terraza`, `cafe`). Si falta una, se muestra un dibujo o un bloque de color. Los prompts y tamaños están en [`docs/guia-fotos-restaurante.md`](../../../docs/guia-fotos-restaurante.md).

## Personalizar

- **Negocio, horario por día, almuerzo, platos, ambientes y campos de la reserva:** [`datos.js`](datos.js). Las horas para reservar salen del horario (`negocio.semana`): el campo `cuando` es de tipo `franjas`, con `paso` (minutos entre horas), `margen` (minutos antes del cierre), `aviso` (anticipación para hoy) y `semanas` (hasta cuándo se puede reservar). El selector está en [`plantilla/SelectorFranjas.jsx`](../../plantilla/SelectorFranjas.jsx).
- **Textos, barra inferior y preguntas:** [`textos.js`](textos.js). Lo dicho sobre alérgenos y parqueo es de ejemplo.
- **Botón "Llamar":** número en `VITE_PHONE_NUMBER` (si está vacío usa el de WhatsApp).
- **Colores, letra y movimiento:** [`tema.css`](tema.css). La letra se importa en [`secciones.jsx`](secciones.jsx).
- **Dibujos:** portada en [`componentes/Cazuela.jsx`](componentes/Cazuela.jsx), plato del almuerzo en [`componentes/Plato.jsx`](componentes/Plato.jsx), mesa de la reserva en [`componentes/MesaReserva.jsx`](componentes/MesaReserva.jsx). **Ícono:** `public/restaurante/favicon.svg`.
