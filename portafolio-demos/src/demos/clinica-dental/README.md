# Dental Alisio (clínica dental)

Ruta: `/demos/clinica-dental`. Formulario de cita junto a la portada (motivo, día, jornada y nombre), servicios en palabras simples que preseleccionan el motivo, primera visita paso a paso, equipo, urgencias, preguntas, horarios y mapa. En celular hay una barra fija con agendar, llamar y cómo llegar. No guarda datos: todo viaja en el mensaje de WhatsApp.

La investigación en la que se basa está en [`docs/investigacion-clinica-dental.md`](../../../docs/investigacion-clinica-dental.md).

## Antes de usarla con una clínica real

- Confirmar la normativa ecuatoriana sobre publicidad de servicios de salud.
- Reemplazar los perfiles del equipo por datos verificables.
- No agregar promesas de resultados ni testimonios sin autorización.

## Personalizar

- **Negocio, horario, servicios, equipo y campos de la cita:** [`datos.js`](datos.js).
- **Textos, primera visita, urgencias y preguntas:** [`textos.js`](textos.js). Las condiciones son de ejemplo.
- **Colores y letra:** [`tema.css`](tema.css). La letra se importa en [`secciones.jsx`](secciones.jsx).
- **Íconos de servicios:** [`componentes/DibujoDental.jsx`](componentes/DibujoDental.jsx). **Ícono del sitio:** `public/clinica-dental/favicon.svg`.
