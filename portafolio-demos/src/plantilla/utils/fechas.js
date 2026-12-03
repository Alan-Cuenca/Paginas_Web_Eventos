// Fechas en el formato "AAAA-MM-DD" que usa el campo de fecha, según la hora local.
export function fechaMinima(dias = 0, hoy = new Date()) {
  const fecha = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + dias);
  const dos = (n) => String(n).padStart(2, '0');
  return `${fecha.getFullYear()}-${dos(fecha.getMonth() + 1)}-${dos(fecha.getDate())}`;
}

const formato = new Intl.DateTimeFormat('es-EC', { weekday: 'long', day: 'numeric', month: 'long' });

// Al mediodía para que la zona horaria no cambie el día.
export const fechaLarga = (texto) => formato.format(new Date(`${texto}T12:00`));

// Día de la semana de una fecha "AAAA-MM-DD". 0 es domingo.
export const diaDeFecha = (fecha) => new Date(`${fecha}T12:00`).getDay();

// Con "semana" (franjas por día), dice si ese día no se atiende.
export const estaCerrado = (semana, fecha) => Boolean(semana && fecha) && !semana[diaDeFecha(fecha)]?.length;
