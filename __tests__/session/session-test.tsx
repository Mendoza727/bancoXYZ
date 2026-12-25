import { screen, userEvent, waitFor } from '@testing-library/react-native';
import { Text } from 'react-native';
import { SessionExpiredDialog } from '@/components/session/SessionExpiredDialog';
import { AppButton } from '@/components/ui/AppButton';
import { HttpError } from '@/config/adapters/http/http-error';
import { http } from '@/config/api/http';
import { storage } from '@/config/storage/storage';
import { useBalance } from '@/hooks/balance/useBalance';
import { useSession } from '@/providers/SessionProvider';
import { renderWithProviders } from '../render';

jest.mock('@/config/api/http', () => ({ http: { get: jest.fn(), post: jest.fn() } }));
jest.mock('@/config/storage/storage', () => ({
  TOKEN_KEY: 'token',
  storage: { getItem: jest.fn(async () => 'guardado'), setItem: jest.fn(), removeItem: jest.fn() },
}));

function Balance() {
  const { data } = useBalance();
  return <Text>{data ? 'con saldo' : 'sin saldo'}</Text>;
}

function TestApp() {
  const { status, signOut } = useSession();
  return (
    <>
      <Text>{status}</Text>
      {status === 'authenticated' && <Balance />}
      <AppButton onPress={signOut}>Salir</AppButton>
      <SessionExpiredDialog />
    </>
  );
}

beforeEach(() => jest.mocked(storage.removeItem).mockClear());

test('un 401 borra el token y explica que la sesión terminó', async () => {
  const user = userEvent.setup();
  jest.mocked(http.get).mockRejectedValue(new HttpError('Token inválido', 401));

  await renderWithProviders(<TestApp />);

  expect(await screen.findByText('Tu sesión terminó')).toBeOnTheScreen();
  expect(await screen.findByText('guest')).toBeOnTheScreen();
  expect(storage.removeItem).toHaveBeenCalledWith('token');

  await user.press(screen.getByRole('button', { name: 'Entrar de nuevo' }));
  await waitFor(() => expect(screen.queryByText('Tu sesión terminó')).not.toBeOnTheScreen());
});

test('cerrar sesión no muestra el aviso', async () => {
  const user = userEvent.setup();
  jest.mocked(http.get).mockResolvedValue({ currency: 'COP', accountBalance: 1000 });

  await renderWithProviders(<TestApp />);
  await screen.findByText('con saldo');
  await user.press(screen.getByRole('button', { name: 'Salir' }));

  expect(await screen.findByText('guest')).toBeOnTheScreen();
  expect(storage.removeItem).toHaveBeenCalledWith('token');
  expect(screen.queryByText('Tu sesión terminó')).not.toBeOnTheScreen();
});
