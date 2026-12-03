# Hierro y Navaja (barbería y gimnasio)

Ruta: `/demos/barberia-gimnasio` (con `?area=gimnasio` abre el gimnasio). La portada son dos mitades que cambian la página. Barbería: pizarra de precios, barberos y turno. Gimnasio: planes, clases por día empezando por hoy, clase de prueba o inscripción. Además, reseñas rotuladas como ejemplo, preguntas, horarios y mapa. En celular hay una barra fija de acciones.

La investigación en la que se basa está en [`docs/investigacion-barberia-gimnasio.md`](../../../docs/investigacion-barberia-gimnasio.md).

Si el cliente solo tiene barbería o solo gimnasio, quita `Mitades` y deja las secciones de su área en [`secciones.jsx`](secciones.jsx).

## Personalizar

- **Negocio, horario, precios, barberos, planes, clases y campos de reserva:** [`datos.js`](datos.js).
- **Textos, reseñas, menú por área y preguntas:** [`textos.js`](textos.js). Las reseñas son inventadas: publica solo opiniones reales y con permiso, o quita la sección.
- **Colores y letra:** [`tema.css`](tema.css). La letra se importa en [`secciones.jsx`](secciones.jsx).
- **Ícono:** `public/barberia-gimnasio/favicon.svg`.
