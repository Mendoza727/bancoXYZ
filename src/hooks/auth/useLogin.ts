import { useMutation } from '@tanstack/react-query';
import { login } from '@/actions/auth/login';
import { storage, TOKEN_KEY } from '@/config/storage/storage';

export function useLogin() {
    return useMutation({
        mutationFn: login,
        onSuccess: async (data) => {
            await storage.setItem(TOKEN_KEY, data.token);
        }
    });
}