// Ejemplo de programa de una boda en Imperial.
// No es el evento de una pareja real: muestra cómo suele transcurrir una
// celebración de ocho horas, como la del Paquete Boda Oro.
// Solo nombra espacios y servicios que el sitio ya ofrece.
// `hora` va en formato 24 h (HH:MM) para el atributo datetime de <time>.

export const programaBoda = {
  titulo: 'Así transcurre una boda en Imperial',
  aviso: 'Ejemplo de programa',
  descripcion:
    'Ocho horas de celebración, desde el atardecer en el jardín hasta el último baile en el salón. Los horarios se ajustan a cada pareja.',
  nota: 'Tu Wedding Planner y el concierge coordinan cada paso con el equipo de banquete.',
  momentos: [
    {
      id: 'recepcion',
      hora: '16:00',
      momento: 'Recepción de invitados',
      lugar: 'Jardín de Cristal',
      descripcion:
        'Los invitados llegan al jardín techado en cristal y la barra exterior de coctelería abre la tarde.',
      icono: 'recepcion',
    },
    {
      id: 'ceremonia',
      hora: '16:45',
      momento: 'Ceremonia simbólica',
      lugar: 'Pérgola de orquídeas',
      descripcion:
        'La pareja sale de la suite nupcial hacia la pérgola, vestida con el diseño floral de autor.',
      icono: 'ceremonia',
    },
    {
      id: 'brindis',
      hora: '17:30',
      momento: 'Primer brindis',
      lugar: 'Jardín de Cristal',
      descripcion:
        'Brindis con espumante al caer la tarde, mientras se toman las fotos con la familia.',
      icono: 'brindis',
    },
    {
      id: 'cena',
      hora: '19:00',
      momento: 'Cena de gala',
      lugar: 'Gran Salón Imperial',
      descripcion:
        'Banquete de cuatro tiempos bajo las arañas de cristal, con el menú elegido en la degustación previa.',
      icono: 'cena',
    },
    {
      id: 'baile',
      hora: '21:00',
      momento: 'Apertura de la pista',
      lugar: 'Gran Salón Imperial',
      descripcion:
        'El primer baile de la pareja abre la fiesta, con iluminación robótica y acústica envolvente.',
      icono: 'baile',
    },
    {
      id: 'cierre',
      hora: '23:30',
      momento: 'Cierre de la noche',
      lugar: 'Gran Salón Imperial',
      descripcion:
        'Último baile y despedida de los invitados. La celebración termina a la medianoche.',
      icono: 'cierre',
    },
  ],
};
