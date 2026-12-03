// DATOS DE LA DEMO DE CLÍNICA DENTAL: negocio, servicios, equipo y campos de la cita.
// Los textos están en textos.js. Todo es ficticio: reemplázalo por los datos del cliente.

import { diaDeFecha } from '../../plantilla/utils/fechas';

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
export const servicios = [
  { id: 'revision', nombre: 'Revisión general', dibujo: 'revision', descripcion: 'Miramos tus dientes y encías y te contamos cómo están.', unidad: 'Cita de unos 30 minutos' },
  { id: 'limpieza', nombre: 'Limpieza', dibujo: 'limpieza', descripcion: 'Retiramos placa y sarro, y te mostramos cómo cuidarte en casa.', unidad: 'Cita de unos 40 minutos' },
  { id: 'calzas', nombre: 'Calzas', dibujo: 'calza', descripcion: 'Reparamos un diente con caries o un borde roto con material del color del diente.', unidad: 'Cita de unos 45 minutos' },
  { id: 'ortodoncia', nombre: 'Ortodoncia', dibujo: 'ortodoncia', descripcion: 'Valoramos la posición de tus dientes y te explicamos las opciones.', unidad: 'Valoración de unos 40 minutos' },
  { id: 'ninos', nombre: 'Atención para niños', dibujo: 'ninos', descripcion: 'Citas pensadas para que conozcan el consultorio a su ritmo.', unidad: 'Cita de unos 30 minutos' },
  { id: 'aclarado', nombre: 'Aclarado dental', dibujo: 'aclarado', descripcion: 'Primero revisamos si es adecuado para ti. El resultado varía en cada persona.', unidad: 'Requiere revisión previa' },
];

export const equipo = [
  { id: 'nadia', nombre: 'Od. Nadia Arrayán', rol: 'Odontología general', descripcion: 'Perfil de ejemplo. Aquí van estudios y registro profesional verificables.' },
  { id: 'teo', nombre: 'Od. Teo Lindero', rol: 'Ortodoncia', descripcion: 'Perfil de ejemplo. Aquí van estudios y registro profesional verificables.' },
  { id: 'camila', nombre: 'Camila Brisa', rol: 'Asistente y citas', descripcion: 'Perfil de ejemplo. Quien te responde y te recibe.' },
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
  { id: 'dia', etiqueta: 'Día que prefieres', resumen: 'Día', tipo: 'fecha', requerido: true, anticipacion: 1, semana: negocio.semana, ayuda: 'Sábado solo en la mañana. Domingo cerrado.' },
  {
    id: 'jornada',
    etiqueta: 'Jornada',
    tipo: 'opciones',
    requerido: true,
    // Un día con una sola franja solo ofrece la mañana.
    opciones: (valores) => {
      const franjas = valores.dia ? negocio.semana[diaDeFecha(valores.dia)] : null;
      const manana = { id: 'manana', nombre: 'Mañana' };
      return franjas?.length === 1 ? [manana] : [manana, { id: 'tarde', nombre: 'Tarde' }];
    },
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
