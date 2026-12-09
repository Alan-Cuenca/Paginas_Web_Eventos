// DATOS DE LA DEMO DE CLÍNICA DENTAL: negocio, servicios, equipo y campos de la cita.
// Los textos están en textos.js. Todo es ficticio: reemplázalo por los datos del cliente.

export const negocio = {
  nombre: 'Dental Alisio',
  logo: '/clinica-dental/favicon.svg',
  lema: 'Atención dental explicada con calma',
  aviso: 'Demo con datos ficticios.',
  direccion: 'Av. del Modelo 300 y Calle Supuesta, consultorio 2, Ambato',
  horario: 'Lunes a viernes y sábado en la mañana',
  semana: {
    0: [],
    1: [['09:00', '13:00'], ['15:00', '19:00']],
    2: [['09:00', '13:00'], ['15:00', '19:00']],
    3: [['09:00', '13:00'], ['15:00', '19:00']],
    4: [['09:00', '13:00'], ['15:00', '19:00']],
    5: [['09:00', '13:00'], ['15:00', '19:00']],
    6: [['09:00', '13:00']],
  },
  correo: 'citas@dentalalisio.example',
  // Texto que busca el mapa de Google. Es una ubicación de ejemplo.
  mapaBusqueda: 'Ambato, Ecuador',
};

// "dibujo": revision, limpieza, calza, ortodoncia, ninos o aclarado.
// "tiempos": cada servicio se explica en tres tiempos: se cuenta, se muestra y se hace.
export const servicios = [
  {
    id: 'revision',
    nombre: 'Revisión general',
    dibujo: 'revision',
    descripcion: 'Miramos tus dientes y encías y te contamos cómo están.',
    unidad: 'Cita de unos 30 minutos',
    tiempos: {
      cuento: 'Qué vamos a mirar: dientes, encías y la forma en que muerdes.',
      muestro: 'El espejito y la lámpara, antes de usarlos.',
      hago: 'Revisamos con calma y te contamos lo que vemos, sin tecnicismos.',
    },
  },
  {
    id: 'limpieza',
    nombre: 'Limpieza',
    dibujo: 'limpieza',
    descripcion: 'Retiramos placa y sarro, y te mostramos cómo cuidarte en casa.',
    unidad: 'Cita de unos 40 minutos',
    tiempos: {
      cuento: 'Qué son la placa y el sarro, y por qué se acumulan.',
      muestro: 'El aparato y el agua con que se limpia, antes de encenderlos.',
      hago: 'Retiramos placa y sarro. Si algo molesta, levantas la mano y paramos.',
    },
  },
  {
    id: 'calzas',
    nombre: 'Calzas',
    dibujo: 'calza',
    descripcion: 'Reparamos un diente con caries o un borde roto con material del color del diente.',
    unidad: 'Cita de unos 45 minutos',
    tiempos: {
      cuento: 'Dónde está la caries o el borde roto y cómo lo vamos a reparar.',
      muestro: 'El material y los instrumentos, para que no haya sorpresas.',
      hago: 'Reparamos el diente, revisamos que muerdas bien y te damos cuidados para después.',
    },
  },
  {
    id: 'ortodoncia',
    nombre: 'Ortodoncia',
    dibujo: 'ortodoncia',
    descripcion: 'Valoramos la posición de tus dientes y te explicamos las opciones.',
    unidad: 'Valoración de unos 40 minutos',
    tiempos: {
      cuento: 'Cómo están tus dientes y qué opciones existen.',
      muestro: 'Modelos de ejemplo de cada opción, para que los tengas en la mano.',
      hago: 'Valoramos y te damos las opciones por escrito. Decides con tiempo.',
    },
  },
  {
    id: 'ninos',
    nombre: 'Atención para niños',
    dibujo: 'ninos',
    descripcion: 'Citas pensadas para que conozcan el consultorio a su ritmo.',
    unidad: 'Cita de unos 30 minutos',
    tiempos: {
      cuento: 'Qué vamos a hacer, con palabras de su edad.',
      muestro: 'Los instrumentos en su mano, para que los toque primero.',
      hago: 'Empezamos por lo más sencillo y al ritmo del niño. Un adulto lo acompaña.',
    },
  },
  {
    id: 'aclarado',
    nombre: 'Aclarado dental',
    dibujo: 'aclarado',
    descripcion: 'Primero revisamos si es adecuado para ti. El resultado varía en cada persona.',
    unidad: 'Requiere revisión previa',
    tiempos: {
      cuento: 'Qué es el aclarado y qué no puede hacer.',
      muestro: 'Una escala de color, para ver de dónde partes.',
      hago: 'Primero te revisamos. Solo si es adecuado para ti, vemos cómo seguir.',
    },
  },
];

export const equipo = [
  { id: 'nadia', nombre: 'Od. Nadia Arrayán', rol: 'Odontología general', descripcion: 'Perfil de ejemplo. Aquí van estudios y registro profesional verificables.' },
  { id: 'teo', nombre: 'Od. Teo Lindero', rol: 'Ortodoncia', descripcion: 'Perfil de ejemplo. Aquí van estudios y registro profesional verificables.' },
  { id: 'camila', nombre: 'Camila Brisa', rol: 'Asistente y citas', descripcion: 'Perfil de ejemplo. Quien te responde y te recibe.' },
];

// Fotos del consultorio (sin personas) en public/clinica-dental/fotos/<id>.webp.
// Sin ninguna foto, la sección «El consultorio» no se muestra.
export const consultorio = [
  { id: 'sala-espera', nombre: 'Sala de espera', descripcion: 'Un lugar tranquilo para esperar tu turno. Puedes llegar unos minutos antes.' },
  { id: 'consultorio', nombre: 'El consultorio', descripcion: 'Aquí te contamos, te mostramos y trabajamos juntos, sin apuro.' },
  { id: 'instrumentos', nombre: 'Los instrumentos', descripcion: 'Los vemos antes de usarlos. Puedes pedir tocarlos y preguntar para qué sirve cada uno.' },
];

export const camposCita = [
  {
    id: 'motivo',
    etiqueta: 'Motivo de la cita',
    resumen: 'Motivo',
    tipo: 'lista',
    requerido: true,
    opciones: [...servicios.map((s) => ({ id: s.id, nombre: s.nombre })), { id: 'otro', nombre: 'Otro o no estoy seguro' }],
  },
  // Día y hora juntos: las horas salen de negocio.semana, cada 30 minutos, desde mañana y hasta
  // 45 minutos antes de cerrar (lo que dura la cita más larga).
  {
    id: 'cuando',
    etiqueta: 'Día y hora que prefieres',
    resumen: 'Día y hora',
    tipo: 'franjas',
    requerido: true,
    semana: negocio.semana,
    paso: 30,
    margen: 45,
    aviso: 24 * 60,
    semanas: 4,
    elegido: 'Tu cita',
    ayuda: 'Sábado solo en la mañana. Domingo cerrado. Te confirmamos por WhatsApp.',
  },
  { id: 'nombre', etiqueta: 'Nombre de quien se atiende', resumen: 'Paciente', tipo: 'texto', requerido: true, autoComplete: 'name', maximo: 50 },
  {
    id: 'primera',
    etiqueta: '¿Es tu primera visita?',
    resumen: 'Primera visita',
    tipo: 'opciones',
    opciones: [
      { id: 'si', nombre: 'Sí' },
      { id: 'no', nombre: 'No' },
    ],
  },
];
