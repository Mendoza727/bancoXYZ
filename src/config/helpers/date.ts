const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const LONG_MONTHS = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];
const BOGOTA_OFFSET_MS = 5 * 60 * 60 * 1000;

// Colombia siempre está en UTC-5; así no depende de la zona horaria del celular
export function getTodayInBogota(): string {
  return new Date(Date.now() - BOGOTA_OFFSET_MS).toISOString().slice(0, 10);
}

// "2026-12-30" → "30 dic 2026". Sin new Date(), que podría correr la fecha un día
export function formatDate(date: string): string {
  const [year, month, day] = date.split('-');
  return `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}`;
}

// "2026-12-30" → "30 de diciembre de 2026"
export function formatLongDate(date: string): string {
  const [year, month, day] = date.split('-');
  return `${Number(day)} de ${LONG_MONTHS[Number(month) - 1]} de ${year}`;
}

// el selector trabaja con Date; usamos el mediodía para no caer en el límite entre dos días
export function toLocalDate(date: string): Date {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(year, month - 1, day, 12);
}

// sin toISOString(), que pasa a UTC y podría cambiar el día
export function fromLocalDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function addDays(date: string, days: number): string {
  const result = toLocalDate(date);
  result.setDate(result.getDate() + days);
  return fromLocalDate(result);
}

export function getTomorrowInBogota(): string {
  return addDays(getTodayInBogota(), 1);
}

export interface DateRange {
  from: string;
  to: string;
}

// el mes completo, para incluir también las agendadas que faltan
export function getMonthRange(today: string): DateRange {
  const month = today.slice(0, 7);
  const [year, monthNumber] = month.split('-').map(Number);
  // el día 0 del mes siguiente es el último de este mes
  const lastDay = new Date(year, monthNumber, 0, 12);
  return { from: `${month}-01`, to: fromLocalDate(lastDay) };
}

// 30 días contando el de hoy
export function getLast30Days(today: string): DateRange {
  return { from: addDays(today, -29), to: today };
}