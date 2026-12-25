import { useMutation } from '@tanstack/react-query';
import { login } from '@/actions/auth/login';
import { useSession } from '@/providers/SessionProvider';

export function useLogin(usesBiometrics: boolean) {
    const { signIn } = useSession();
    return useMutation({ mutationFn: login, onSuccess: (session) => signIn(session, usesBiometrics) });
}