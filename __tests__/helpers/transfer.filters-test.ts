import { countSheetFilters, EMPTY_FILTERS, filterTransfers } from '@/config/helpers/transfer.filters';
import { buildTransfer, carlos, maria } from '../fixtures';

const first = buildTransfer({ payee: maria, amount: 15000, date: '2026-12-24' });
const second = buildTransfer({ payee: carlos, amount: 80000, date: '2026-12-30' });

test.each([
  ['sin filtros', {}, [first, second]],
  ['nombre sin tilde', { name: ' maria ' }, [first]],
  ['segundo nombre, en mayúsculas', { name: 'ANDRES' }, [second]],
  ['nombre que no existe', { name: 'zzz' }, []],
  ['valor mínimo, incluido', { minAmount: 80000 }, [second]],
  ['valor máximo, incluido', { maxAmount: 15000 }, [first]],
  ['desde, incluido', { from: '2026-12-30' }, [second]],
  ['hasta, incluido', { to: '2026-12-24' }, [first]],
  ['varios a la vez', { name: 'maria', minAmount: 50000 }, []],
])('filtra por %s', (_case, filters, expected) => {
  expect(filterTransfers([first, second], { ...EMPTY_FILTERS, ...filters })).toEqual(expected);
});

test('cuenta valor y fechas como un filtro cada uno, sin el nombre', () => {
  expect(countSheetFilters({ ...EMPTY_FILTERS, name: 'maria' })).toBe(0);
  expect(countSheetFilters({ ...EMPTY_FILTERS, minAmount: 1, maxAmount: 2, from: '2026-12-01' })).toBe(2);
});
