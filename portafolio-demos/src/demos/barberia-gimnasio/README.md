# Hierro y Navaja (barbería y gimnasio)

Ruta: `/demos/barberia-gimnasio` (con `?area=gimnasio` abre el gimnasio). La portada son dos mitades que cambian la página, y cada una hace el gesto de su oficio al elegirla (la tijera se cierra, la pesa se levanta). Barbería: pizarra de precios, barberos y turno con día y hora entre las libres. Gimnasio: planes con discos que se arman (uno, dos o tres por lado), clases por día empezando por hoy, clase de prueba o inscripción. Además, reseñas rotuladas como ejemplo, preguntas, horarios y mapa. En celular hay una barra fija de acciones.

La investigación en la que se basa está en [`docs/investigacion-barberia-gimnasio.md`](../../../docs/investigacion-barberia-gimnasio.md).

Si el cliente solo tiene barbería o solo gimnasio, quita `Mitades` y deja las secciones de su área en [`secciones.jsx`](secciones.jsx).

## Personalizar

- **Negocio, horarios, precios, barberos, planes, clases y campos de reserva:** [`datos.js`](datos.js). `negocio.semana` es el horario del gimnasio y `semanaBarberia`, el de la barbería. Las horas del turno salen de `semanaBarberia`: el campo `cuando` es de tipo `franjas`, con `paso` (30 minutos), `margen` (60, para que el servicio termine antes de cerrar), `aviso` (30 minutos desde ahora) y `semanas`.
- **Textos, reseñas, menú por área y preguntas:** [`textos.js`](textos.js). Las reseñas son inventadas: publica solo opiniones reales y con permiso, o quita la sección.
- **Colores, letra y movimiento:** [`tema.css`](tema.css), con todo el movimiento dentro de `prefers-reduced-motion: no-preference`. Catálogo y reglas en la skill `hierro-vivo`. Los discos de los planes se dibujan en [`componentes/Discos.jsx`](componentes/Discos.jsx). La letra se importa en [`secciones.jsx`](secciones.jsx).
- **Ícono:** `public/barberia-gimnasio/favicon.svg`.
