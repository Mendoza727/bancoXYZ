import { useQuery } from '@tanstack/react-query';
import { getPayee } from '@/actions/payees/get-payee';
import { HttpError } from '@/config/adapters/http/http-error';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';

function isNotFound(error: unknown): boolean {
  return error instanceof HttpError && error.status === 404;
}

export function usePayee(document: string) {
  const debounced = useDebouncedValue(document);
  const { data, error, refetch } = useQuery({
    queryKey: ['payee', debounced],
    queryFn: () => getPayee(debounced),
    enabled: debounced !== '',
    // si no existe, reintentar no cambia nada
    retry: (failures, error) => failures < 1 && !isNotFound(error),
  });

  // mientras el usuario escribe, el resultado es del documento anterior: no lo mostramos
  const isCurrent = document !== '' && debounced === document;

  return {
    payee: isCurrent ? data : undefined,
    notFound: isCurrent && isNotFound(error),
    failed: isCurrent && error !== null && !isNotFound(error),
    refetch,
  };
}