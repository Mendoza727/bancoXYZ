import { screen, userEvent } from '@testing-library/react-native';
import { Text } from 'react-native';
import { biometrics } from '@/config/biometrics/biometrics';
import { http } from '@/config/api/http';
import { storage } from '@/config/storage/storage';
import { useSession } from '@/providers/SessionProvider';
import { UnlockScreen } from '@/screens/auth/UnlockScreen';
import { ConfirmTransferScreen } from '@/screens/transfers/ConfirmTransferScreen';
import { carlos } from '../fixtures';
import { renderWithProviders } from '../render';

jest.mock('@/config/api/http', () => ({ http: { get: jest.fn(), post: jest.fn() } }));
jest.mock('@/config/biometrics/biometrics', () => ({ biometrics: { isAvailable: jest.fn(), authenticate: jest.fn() } }));
jest.mock('@/config/storage/storage', () => {
  const saved: Record<string, string> = { token: 'guardado', userName: 'Laura Gómez', usesBiometrics: 'true' };
  return {
    TOKEN_KEY: 'token',
    storage: { getItem: jest.fn(async (key: string) => saved[key] ?? null), setItem: jest.fn(), removeItem: jest.fn() },
  };
});
jest.mock('expo-router', () => ({
  router: { back: jest.fn(), dismissTo: jest.fn() },
  useLocalSearchParams: () => ({ amount: '1000', document: '900000001', date: '2020-01-01', idempotencyKey: 'clave-1' }),
  usePreventRemove: () => jest.fn(),
}));

const authenticate = jest.mocked(biometrics.authenticate);

function TestApp() {
  const { status } = useSession();
  return status === 'locked' ? <UnlockScreen /> : <Text>{status}</Text>;
}

beforeEach(() => {
  authenticate.mockReset();
  jest.mocked(http.post).mockReset();
  jest.mocked(storage.removeItem).mockClear();
});

test('una sesión guardada con huella empieza bloqueada y se abre al confirmar', async () => {
  const user = userEvent.setup();
  authenticate.mockResolvedValueOnce(false).mockResolvedValueOnce(true);

  await renderWithProviders(<TestApp />);

  expect(await screen.findByText('Hola de nuevo, Laura')).toBeOnTheScreen();
  expect(await screen.findByText(/No pudimos reconocerte/)).toBeOnTheScreen();
  expect(screen.queryByText('authenticated')).not.toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Desbloquear' }));
  expect(await screen.findByText('authenticated')).toBeOnTheScreen();
});

test('"Usar contraseña" borra la sesión y vuelve al login', async () => {
  const user = userEvent.setup();
  authenticate.mockResolvedValue(false);

  await renderWithProviders(<TestApp />);
  await user.press(await screen.findByRole('button', { name: 'Usar contraseña' }));

  expect(await screen.findByText('guest')).toBeOnTheScreen();
  expect(storage.removeItem).toHaveBeenCalledWith('token');
});

test('sin huella confirmada, la transferencia no se envía', async () => {
  const user = userEvent.setup();
  authenticate.mockResolvedValueOnce(false).mockResolvedValueOnce(true);
  jest.mocked(http.post).mockResolvedValue({ status: 'success' });
  jest.mocked(http.get).mockImplementation(async (url: string): Promise<any> =>
    url === '/balance' ? { currency: 'COP', accountBalance: 1000000 } : carlos,
  );

  await renderWithProviders(<ConfirmTransferScreen />);
  await screen.findByText('Confirma con tu huella o Face ID');
  const button = () => screen.getByRole('button', { name: 'Transferir $ 1.000' });

  await user.press(button());
  expect(await screen.findByText(/No pudimos confirmar que eres tú/)).toBeOnTheScreen();
  expect(http.post).not.toHaveBeenCalled();

  await user.press(button());
  expect(await screen.findByText('Enviaste $ 1.000')).toBeOnTheScreen();
  expect(http.post).toHaveBeenCalledTimes(1);
});
