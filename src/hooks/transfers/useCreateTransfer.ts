import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createTransfer } from '@/actions/transfers/create-transfer';
import { HttpError } from '@/config/adapters/http/http-error';
import { useSession } from '@/providers/SessionProvider';

export function useCreateTransfer() {
    const queryClient = useQueryClient();
    const { expireSession } = useSession();

    return useMutation({
        mutationFn: createTransfer,
        onSuccess: () => {
            // el saldo y la lista guardados ya no son correctos: se piden de nuevo
            queryClient.invalidateQueries({ queryKey: ['balance'] });
            queryClient.invalidateQueries({ queryKey: ['transfers'] });
        },
        onError: (error) => {
            // SessionProvider solo escucha las consultas, no las mutaciones
            if (error instanceof HttpError && error.status === 401) expireSession();
        },
    });
}