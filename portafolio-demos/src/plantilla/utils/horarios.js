// "semana" indica las franjas de cada día: 0 es domingo. Un día sin franjas está cerrado.
// Ejemplo: { 1: [['09:00', '13:00'], ['15:00', '19:00']], 0: [] }
export const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
export const ORDEN = [1, 2, 3, 4, 5, 6, 0];

const reloj = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Guayaquil',
  weekday: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});
const cortos = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Día y hora actuales en Ecuador, sin importar dónde esté quien visita.
export function ahoraEnEcuador(fecha = new Date()) {
  const partes = Object.fromEntries(reloj.formatToParts(fecha).map((p) => [p.type, p.value]));
  return { dia: cortos.indexOf(partes.weekday), hora: `${partes.hour}:${partes.minute}` };
}

export function estadoAhora(semana, fecha) {
  const { dia, hora } = ahoraEnEcuador(fecha);
  const franja = (semana[dia] ?? []).find(([abre, cierra]) => hora >= abre && hora < cierra);
  if (franja) return { abierto: true, texto: `Abierto ahora, hasta las ${franja[1]}` };

  const luego = (semana[dia] ?? []).find(([abre]) => hora < abre);
  if (luego) return { abierto: false, texto: `Cerrado. Abre hoy a las ${luego[0]}` };

  for (let salto = 1; salto <= 7; salto += 1) {
    const siguiente = (dia + salto) % 7;
    const primera = semana[siguiente]?.[0];
    if (primera) {
      const cuando = salto === 1 ? 'mañana' : `el ${DIAS[siguiente].toLowerCase()}`;
      return { abierto: false, texto: `Cerrado. Abre ${cuando} a las ${primera[0]}` };
    }
  }
  return { abierto: false, texto: 'Cerrado' };
}

export const textoFranjas = (franjas = []) =>
  franjas.length ? franjas.map(([a, c]) => `${a} a ${c}`).join(' y ') : 'Cerrado';
