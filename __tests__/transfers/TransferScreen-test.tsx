import { screen, userEvent } from '@testing-library/react-native';
import { router } from 'expo-router';
import { http } from '@/config/api/http';
import { TransferScreen } from '@/screens/transfers/TransferScreen';
import { carlos } from '../fixtures';
import { renderWithProviders } from '../render';

jest.mock('@/config/api/http', () => ({ http: { get: jest.fn(), post: jest.fn() } }));
jest.mock('@/config/storage/storage', () => ({
  TOKEN_KEY: 'token',
  storage: { getItem: jest.fn(async () => 'x'), setItem: jest.fn(), removeItem: jest.fn() },
}));
jest.mock('expo-router', () => ({ router: { push: jest.fn(), back: jest.fn() }, useLocalSearchParams: () => ({}) }));
let mockKeyCount = 0;
jest.mock('expo-crypto', () => ({ randomUUID: () => `clave-${++mockKeyCount}` }));
jest.mock('@/components/ui/AppDatePicker', () => ({ AppDatePicker: () => null }));

const user = userEvent.setup();

beforeEach(async () => {
  jest.mocked(router.push).mockClear();
  jest.mocked(http.get).mockImplementation(async (url: string): Promise<any> => {
    if (url === '/balance') return { currency: 'COP', accountBalance: 1000000 };
    if (url === '/transferlist') return [];
    return carlos;
  });

  await renderWithProviders(<TransferScreen />);
  await screen.findByText('Disponible: $ 1.000.000,00');
});

const reviewButton = () => screen.getByRole('button', { name: 'Revisar transferencia' });

async function fillForm(amount: string) {
  await user.type(screen.getByLabelText('Valor'), amount);
  await user.type(screen.getByLabelText('Documento del destinatario'), carlos.document);
  await screen.findByText(carlos.name);
}

test('no deja continuar hoy si no alcanza el saldo, pero sí agendar', async () => {
  await fillForm('1500000');

  expect(screen.getByText(/No te alcanza el saldo/)).toBeOnTheScreen();
  expect(reviewButton()).toBeDisabled();

  await user.press(screen.getByText('Otra fecha'));

  expect(screen.queryByText(/No te alcanza el saldo/)).not.toBeOnTheScreen();
  expect(reviewButton()).toBeEnabled();
});

test('revisar dos veces los mismos datos usa la misma clave; si cambian, otra', async () => {
  await fillForm('1000');
  await user.press(reviewButton());
  await user.press(reviewButton());
  await user.type(screen.getByLabelText('Valor'), '0');
  await user.press(reviewButton());

  const keys = jest.mocked(router.push).mock.calls.map(([href]) => (href as any).params.idempotencyKey);
  expect(keys).toHaveLength(3);
  expect(keys[0]).toBeTruthy();
  expect(keys[1]).toBe(keys[0]);
  expect(keys[2]).not.toBe(keys[0]);
});
