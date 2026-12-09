// Horas para reservar que salen de "semana" (franjas por día, 0 es domingo).
// El valor del campo es "AAAA-MM-DD" (solo el día) o "AAAA-MM-DDTHH:MM" (día y hora).
import { diaDeFecha, fechaLarga } from './fechas.js';

const minutos = (hora) => Number(hora.slice(0, 2)) * 60 + Number(hora.slice(3));
const dos = (n) => String(n).padStart(2, '0');
const reloj = (total) => `${dos(Math.floor(total / 60))}:${dos(total % 60)}`;

const formato = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Guayaquil',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

// Fecha y hora de hoy en Ecuador, sin importar dónde esté quien visita.
export function momentoEnEcuador(cuando = new Date()) {
  const p = Object.fromEntries(formato.formatToParts(cuando).map((x) => [x.type, x.value]));
  return { fecha: `${p.year}-${p.month}-${p.day}`, hora: `${p.hour}:${p.minute}` };
}

// Al mediodía para que el cambio de hora no mueva el día.
export function sumarDias(fecha, dias) {
  const d = new Date(`${fecha}T12:00`);
  d.setDate(d.getDate() + dias);
  return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
}

export const diasEntre = (desde, hasta) => Math.round((new Date(`${hasta}T12:00`) - new Date(`${desde}T12:00`)) / 86400000);

export function separar(valor = '') {
  const [fecha = '', hora = ''] = valor.split('T');
  return { fecha, hora };
}

// Horas libres de un día. Opciones del campo:
// paso: minutos entre una hora y otra (30).
// margen: minutos antes del cierre en que ya no se reserva (60).
// aviso: minutos que deben faltar para reservar hoy (0).
// semanas: cuántas semanas hacia adelante se puede reservar (3).
export function horasDelDia(campo, fecha, ahora = momentoEnEcuador()) {
  const { semana, paso = 30, margen = 60, aviso = 0, semanas = 3 } = campo;
  if (!fecha || fecha < ahora.fecha || fecha >= sumarDias(ahora.fecha, semanas * 7)) return [];
  const desde = fecha === ahora.fecha ? minutos(ahora.hora) + aviso : 0;
  return (semana[diaDeFecha(fecha)] ?? []).flatMap(([abre, cierra]) => {
    const horas = [];
    for (let t = minutos(abre); t <= minutos(cierra) - margen; t += paso) {
      if (t >= desde) horas.push(reloj(t));
    }
    return horas;
  });
}

export const parteDelDia = (hora) => (hora < '12:00' ? 'Mañana' : hora < '19:00' ? 'Tarde' : 'Noche');

// En qué parte del día se muestra una hora. Si el día tiene dos turnos (por ejemplo de 9 a 13 y
// de 15 a 19), cada hora va con su turno: las 12:00 son de la mañana. Con un solo turno, se
// agrupa por la hora.
export function parteDeHora(campo, fecha, hora) {
  const turnos = campo.semana[diaDeFecha(fecha)] ?? [];
  if (turnos.length < 2) return parteDelDia(hora);
  const turno = turnos.find(([abre, cierra]) => hora >= abre && hora < cierra);
  return parteDelDia(turno ? turno[0] : hora);
}

// Texto para el mensaje. Vacío si falta la hora o si ya no está libre.
export function lecturaFranja(campo, valor, ahora) {
  const { fecha, hora } = separar(valor);
  return hora && horasDelDia(campo, fecha, ahora).includes(hora) ? `${fechaLarga(fecha)}, a las ${hora}` : '';
}
