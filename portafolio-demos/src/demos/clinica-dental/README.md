# Dental Alisio (clínica dental)

Ruta: `/demos/clinica-dental`. Formulario de cita junto a la portada (motivo, día y hora en un selector de franjas, y nombre), tres frases que ordenan la página («te lo contamos, te lo mostramos, lo hacemos juntos»), servicios en palabras simples con «Cómo es» (la explicación en tres tiempos) que preseleccionan el motivo, «Cómo es tu primera cita» en cinco pasos con un botón que abre la cita con «primera visita» marcada, equipo, urgencias, preguntas en acordeón, horarios y mapa. En celular hay una barra fija con agendar, llamar y cómo llegar. No guarda datos: todo viaja en el mensaje de WhatsApp.

La investigación en la que se basa está en [`docs/investigacion-clinica-dental.md`](../../../docs/investigacion-clinica-dental.md).

## Antes de usarla con una clínica real

- Confirmar la normativa ecuatoriana sobre publicidad de servicios de salud.
- Reemplazar los perfiles del equipo por datos verificables.
- No agregar promesas de resultados ni testimonios sin autorización.

## Personalizar

- **Negocio, horario, servicios, equipo y campos de la cita:** [`datos.js`](datos.js). Las horas de la cita salen de `negocio.semana`: el campo `cuando` es de tipo `franjas`, con `paso` (30 minutos), `margen` (45, lo que dura la cita más larga), `aviso` (24 horas, para citar desde mañana) y `semanas`. Cada servicio lleva `tiempos` (`cuento`, `muestro` y `hago`), que se leen en «Cómo es».
- **Textos, primera visita, urgencias y preguntas:** [`textos.js`](textos.js). Las condiciones son de ejemplo. Las tres frases de la portada son `lema`. «Cómo es» se dibuja en [`componentes/TresTiempos.jsx`](componentes/TresTiempos.jsx) y las frases en [`componentes/Lema.jsx`](componentes/Lema.jsx).
- **Pasos de la primera cita:** `primeraVisita.pasos` en [`textos.js`](textos.js). Cada paso lleva `titulo`, `texto` e `icono` (`calendario`, `carta`, `chat`, `buscar` o `decidir`). El último paso lleva la marca durazno. El recuadro lateral sale de `primeraVisita.invitacion`. Se dibuja en [`componentes/PrimeraVisita.jsx`](componentes/PrimeraVisita.jsx).
- **Preguntas:** se dibujan con [`componentes/PreguntasClinica.jsx`](componentes/PreguntasClinica.jsx), un acordeón con `details` y `summary` en el que se pueden abrir varias a la vez. Las demás demos siguen usando `plantilla/Preguntas.jsx`.
- **Movimiento:** en [`tema.css`](tema.css), solo con `prefers-reduced-motion: no-preference`. Las tres frases llegan una tras otra; al abrir «Cómo es» los tres tiempos se encienden en orden; el trazo entre pasos se dibuja al bajar por la página (si el navegador no lo admite, queda completo); la respuesta de cada pregunta se despliega con calma y las horas del día elegido asoman desde abajo. Catálogo y reglas en la skill `dental-vivo`.
- **Colores y letra:** [`tema.css`](tema.css). La letra se importa en [`secciones.jsx`](secciones.jsx).
- **Íconos de servicios:** [`componentes/DibujoDental.jsx`](componentes/DibujoDental.jsx). **Ícono del sitio:** `public/clinica-dental/favicon.svg`.
