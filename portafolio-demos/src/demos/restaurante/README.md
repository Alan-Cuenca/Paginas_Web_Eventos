# Fogón del Mirlo (restaurante y cafetería)

Ruta: `/demos/restaurante`. Estado "Abierto ahora" (hora de Ecuador), carta en texto por momentos del día con almuerzo del día, reserva con día, hora, personas y zona, preguntas, horarios y mapa. En celular hay una barra fija con reservar, carta, llamar y cómo llegar. No hay pagos ni reservas automáticas.

La investigación en la que se basa está en [`docs/investigacion-restaurante.md`](../../../docs/investigacion-restaurante.md).

## Personalizar

- **Negocio, horario por día, platos y campos de la reserva:** [`datos.js`](datos.js). Las horas para reservar salen del horario.
- **Textos, almuerzo del día, barra inferior y preguntas:** [`textos.js`](textos.js). Lo dicho sobre alérgenos y parqueo es de ejemplo.
- **Botón "Llamar":** número en `VITE_PHONE_NUMBER` (si está vacío usa el de WhatsApp).
- **Colores y letra:** [`tema.css`](tema.css). La letra se importa en [`secciones.jsx`](secciones.jsx).
- **Dibujo de la portada:** [`componentes/Mesa.jsx`](componentes/Mesa.jsx). **Ícono:** `public/restaurante/favicon.svg`.
