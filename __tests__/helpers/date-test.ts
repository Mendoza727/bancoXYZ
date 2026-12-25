import {
  addDays, formatDate, formatLongDate, fromLocalDate, getLast30Days, getMonthRange,
  getTodayInBogota, getTomorrowInBogota, toLocalDate,
} from '@/config/helpers/date';

afterEach(() => jest.useRealTimers());

test.each([
  ['2026-12-25T04:59:59Z', '2026-12-24'], // en Bogotá todavía es 24
  ['2026-12-25T05:00:00Z', '2026-12-25'],
])('a las %s, en Bogotá es %s', (now, expected) => {
  jest.useFakeTimers({ now: new Date(now) });
  expect(getTodayInBogota()).toBe(expected);
});

test('mañana cambia de año', () => {
  jest.useFakeTimers({ now: new Date('2026-12-31T15:00:00Z') });
  expect(getTomorrowInBogota()).toBe('2027-01-01');
});

test('muestra la fecha corta y la larga', () => {
  expect(formatDate('2026-12-05')).toBe('5 dic 2026');
  expect(formatLongDate('2026-12-30')).toBe('30 de diciembre de 2026');
});

test('pasar a Date y volver no cambia el día', () => {
  expect(fromLocalDate(toLocalDate('2026-03-01'))).toBe('2026-03-01');
});

test('addDays respeta los años bisiestos', () => {
  expect(addDays('2028-02-28', 1)).toBe('2028-02-29');
  expect(addDays('2026-02-28', 1)).toBe('2026-03-01');
});

test('getMonthRange cubre el mes completo', () => {
  expect(getMonthRange('2026-12-24')).toEqual({ from: '2026-12-01', to: '2026-12-31' });
  expect(getMonthRange('2028-02-10')).toEqual({ from: '2028-02-01', to: '2028-02-29' });
});

test('getLast30Days cuenta el día de hoy', () => {
  expect(getLast30Days('2026-12-24')).toEqual({ from: '2026-11-25', to: '2026-12-24' });
});
