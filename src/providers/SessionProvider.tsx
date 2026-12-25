import { createContext, use, useEffect, useState, type PropsWithChildren } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import type { Session } from '@/actions/auth/login';
import { HttpError } from '@/config/adapters/http/http-error';
import { storage, TOKEN_KEY } from '@/config/storage/storage';

const USER_NAME_KEY = 'userName';

type Status = 'loading' | 'guest' | 'authenticated';

interface SessionContextValue {
  status: Status;
  userName: string | null;
  signIn: (session: Session) => Promise<void>;
  signOut: () => Promise<void>;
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

  async function signIn(session: Session) {
    // el token va primero: el inicio pide el saldo apenas se muestra
    await storage.setItem(TOKEN_KEY, session.token);
    await storage.setItem(USER_NAME_KEY, session.user.name);
    setUserName(session.user.name);
    setStatus('authenticated');
  }

  async function signOut() {
    await storage.removeItem(TOKEN_KEY);
    await storage.removeItem(USER_NAME_KEY);
    setUserName(null);
    setStatus('guest');
    // sin esto, el siguiente usuario vería el saldo del anterior
    queryClient.clear();
  }

  // al abrir la app: ¿quedó una sesión guardada?
  useEffect(() => {
    async function restore() {
      try {
        const token = await storage.getItem(TOKEN_KEY);
        setUserName(await storage.getItem(USER_NAME_KEY));
        setStatus(token ? 'authenticated' : 'guest');
      } catch {
        // si no se puede leer, pedimos entrar de nuevo en vez de quedarnos en el splash
        setStatus('guest');
      }
    }

    restore();
  }, []);

  // el token dura 1 hora: si el backend responde 401, la sesión terminó
  useEffect(
    () =>
      queryClient.getQueryCache().subscribe((event) => {
        if (event.type !== 'updated' || event.action.type !== 'error') return;

        const { error } = event.action;
        if (error instanceof HttpError && error.status === 401) signOut();
      }),
    [queryClient],
  );

  return (
    <SessionContext value={{ status, userName, signIn, signOut }}>
      {children}
    </SessionContext>
  );
}
