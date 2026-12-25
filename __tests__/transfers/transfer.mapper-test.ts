import { toTransfer } from '@/infrastructure/mappers/transfer.mapper';
import { carlos } from '../fixtures';

beforeEach(() => jest.useFakeTimers({ now: new Date('2026-12-24T15:00:00Z') }));
afterEach(() => jest.useRealTimers());

test.each([
  ['2026-12-23', 'sent'],
  ['2026-12-24', 'sent'],
  ['2026-12-25', 'scheduled'],
])('una transferencia del %s queda como %s', (date, status) => {
  const response = { value: 150000, date, currency: 'COP', payeer: carlos };

  expect(toTransfer(response)).toEqual({ amount: 150000, date, currency: 'COP', status, payee: carlos });
});
