import { createContext, use, useEffect, useEffectEvent, useState, type PropsWithChildren } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import type { Session } from '@/actions/auth/login';
import { HttpError } from '@/config/adapters/http/http-error';
import { biometrics } from '@/config/biometrics/biometrics';
import { storage, TOKEN_KEY } from '@/config/storage/storage';

const USER_NAME_KEY = 'userName';
const BIOMETRICS_KEY = 'usesBiometrics';

// locked: hay una sesión guardada, pero falta la huella
type Status = 'loading' | 'guest' | 'locked' | 'authenticated';

interface SessionContextValue {
  status: Status;
  userName: string | null;
  usesBiometrics: boolean;
  signIn: (session: Session, usesBiometrics: boolean) => Promise<void>;
  unlock: () => Promise<boolean>;
  signOut: () => Promise<void>;
  hasExpired: boolean;
  expireSession: () => Promise<void>;
  dismissExpired: () => void;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function useSession() {
  const value = use(SessionContext);
  if (!value) throw new Error('useSession debe usarse dentro de SessionProvider');
  return value;
}

export function SessionProvider({ children }: PropsWithChildren) {
  const queryClient = useQueryClient();
  const [status, setStatus] = useState<Status>('loading');
  const [userName, setUserName] = useState<string | null>(null);
  const [usesBiometrics, setUsesBiometrics] = useState(false);
  const [hasExpired, setHasExpired] = useState(false);

  async function signIn(session: Session, withBiometrics: boolean) {
    // el token va primero: el inicio pide el saldo apenas se muestra
    await storage.setItem(TOKEN_KEY, session.token);
    await storage.setItem(USER_NAME_KEY, session.user.name);
    await storage.setItem(BIOMETRICS_KEY, String(withBiometrics));
    setUserName(session.user.name);
    setUsesBiometrics(withBiometrics);
    setStatus('authenticated');
  }

  async function unlock() {
    const isConfirmed = await biometrics.authenticate('Entra a BancoXYZ');
    if (isConfirmed) setStatus('authenticated');
    return isConfirmed;
  }

  // la preferencia de huella se conserva: no es un dato secreto
  async function signOut() {
    await storage.removeItem(TOKEN_KEY);
    await storage.removeItem(USER_NAME_KEY);
    setUserName(null);
    setStatus('guest');
    // sin esto, el siguiente usuario vería el saldo del anterior
    queryClient.clear();
  }

  // igual que cerrar sesión, pero el login explica por qué volvió
  async function expireSession() {
    // varias peticiones pueden fallar a la vez, o llegar tarde cuando ya salió
    if (status !== 'authenticated') return;
    setHasExpired(true);
    await signOut();
  }

  // al abrir la app: ¿quedó una sesión guardada?
  useEffect(() => {
    async function restore() {
      try {
        const token = await storage.getItem(TOKEN_KEY);
        setUserName(await storage.getItem(USER_NAME_KEY));
        const isProtected = (await storage.getItem(BIOMETRICS_KEY)) === 'true';
        setUsesBiometrics(isProtected);

        if (!token) setStatus('guest');
        else setStatus(isProtected ? 'locked' : 'authenticated');
      } catch {
        // si no se puede leer, pedimos entrar de nuevo en vez de quedarnos en el splash
        setStatus('guest');
      }
    }

    restore();
  }, []);

  const handleQueryError = useEffectEvent((error: unknown) => {
    if (error instanceof HttpError && error.status === 401) expireSession();
  });

  // el token dura 1 hora: si el backend responde 401, la sesión terminó
  useEffect(
    () =>
      queryClient.getQueryCache().subscribe((event) => {
        if (event.type !== 'updated' || event.action.type !== 'error') return;

        handleQueryError(event.action.error);
      }),
    [queryClient],
  );

  return (
    <SessionContext
      value={{
        status,
        userName,
        usesBiometrics,
        signIn,
        unlock,
        signOut,
        hasExpired,
        expireSession,
        dismissExpired: () => setHasExpired(false),
      }}
    >
      {children}
    </SessionContext>
  );
}
