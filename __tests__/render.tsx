import type { ReactElement } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react-native';
import { PaperProvider } from 'react-native-paper';
import { theme } from '@/config/theme/theme';
import { SessionProvider } from '@/providers/SessionProvider';

// los mismos providers de la app, sin reintentos para que las pruebas no esperen
export function renderWithProviders(element: ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: Infinity }, mutations: { gcTime: Infinity } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <PaperProvider theme={theme}>
        <SessionProvider>{element}</SessionProvider>
      </PaperProvider>
    </QueryClientProvider>,
  );
}
