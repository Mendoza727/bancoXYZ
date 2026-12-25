import { formatMoney, formatWholeMoney, parseWholeMoney } from '@/config/helpers/format.money';

test.each([
  [0, '$ 0,00'],
  [1000, '$ 1.000,00'],
  [1000000.5, '$ 1.000.000,50'],
])('formatMoney(%p) muestra %p', (value, expected) => {
  expect(formatMoney(value)).toBe(expected);
});

test('formatWholeMoney no muestra decimales', () => {
  expect(formatWholeMoney(150000)).toBe('$ 150.000');
});

test.each([
  ['$ 150.000', 150000],
  ['', 0],
  ['$ ', 0],
  ['abc', 0],
  ['9999999999999', 999999999999], // el backend acepta hasta 12 cifras
])('parseWholeMoney(%p) es %p', (text, expected) => {
  expect(parseWholeMoney(text)).toBe(expected);
});
