import { getRecentPayees } from '@/config/helpers/payees';
import { buildTransfer, carlos, maria } from '../fixtures';

test('no repite destinatarios y conserva el orden', () => {
  const transfers = [maria, carlos, maria].map((payee) => buildTransfer({ payee }));
  expect(getRecentPayees(transfers)).toEqual([maria, carlos]);
});

test('devuelve máximo tres', () => {
  const transfers = ['1', '2', '3', '4'].map((document) => buildTransfer({ payee: { document, name: document } }));
  expect(getRecentPayees(transfers)).toHaveLength(3);
});
