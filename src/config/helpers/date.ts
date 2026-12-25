const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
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