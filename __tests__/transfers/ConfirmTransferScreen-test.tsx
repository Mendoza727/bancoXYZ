import { screen, userEvent } from '@testing-library/react-native';
import { HttpError } from '@/config/adapters/http/http-error';
import { http } from '@/config/api/http';
import { getTodayInBogota } from '@/config/helpers/date';
import { ConfirmTransferScreen } from '@/screens/transfers/ConfirmTransferScreen';
import { carlos } from '../fixtures';
import { renderWithProviders } from '../render';

const mockParams = { amount: '1000', document: '900000001', date: '', idempotencyKey: 'clave-1' };

jest.mock('@/config/api/http', () => ({ http: { get: jest.fn(), post: jest.fn() } }));
jest.mock('@/config/storage/storage', () => ({
  TOKEN_KEY: 'token',
  storage: { getItem: jest.fn(async () => 'x'), setItem: jest.fn(), removeItem: jest.fn() },
}));
jest.mock('expo-router', () => ({
  router: { back: jest.fn(), dismissTo: jest.fn() },
  useLocalSearchParams: () => mockParams,
  usePreventRemove: () => jest.fn(),
}));

test('si se cae la conexión, reintentar envía la misma clave', async () => {
  const user = userEvent.setup();
  mockParams.date = getTodayInBogota();
  jest.mocked(http.get).mockImplementation(async (url: string): Promise<any> =>
    url === '/balance' ? { currency: 'COP', accountBalance: 1000000 } : carlos,
  );
  jest.mocked(http.post).mockRejectedValueOnce(new HttpError('Sin conexión')).mockResolvedValueOnce({ status: 'success' });

  await renderWithProviders(<ConfirmTransferScreen />);
  await user.press(await screen.findByRole('button', { name: 'Transferir $ 1.000' }));
  await screen.findByText(/reintentar sin riesgo/);
  await user.press(screen.getByRole('button', { name: 'Transferir $ 1.000' }));

  expect(await screen.findByText('Enviaste $ 1.000')).toBeOnTheScreen();

  const expected = [
    '/transfer',
    { value: 1000, currency: 'COP', payeerDocument: '900000001', transferDate: mockParams.date },
    { headers: { 'Idempotency-Key': 'clave-1' } },
  ];
  expect(jest.mocked(http.post).mock.calls).toEqual([expected, expected]);
});
