import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SplashScreen, Stack } from 'expo-router';
import { SessionExpiredDialog } from '@/components/session/SessionExpiredDialog';
import { SessionProvider, useSession } from '@/providers/SessionProvider';
import { StatusBar } from 'expo-status-bar';
import { PaperProvider } from 'react-native-paper';
import { theme } from '@/config/theme/theme';

import { useFonts } from 'expo-font';
import { HankenGrotesk_400Regular } from '@expo-google-fonts/hanken-grotesk/400Regular';
import { HankenGrotesk_500Medium } from '@expo-google-fonts/hanken-grotesk/500Medium';
import { HankenGrotesk_700Bold } from '@expo-google-fonts/hanken-grotesk/700Bold';
import { useEffect } from 'react';

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 1
        },
    },
});

SplashScreen.preventAutoHideAsync();

function RootNavigator({ fontsReady }: { fontsReady: boolean }) {
    const { status } = useSession();
    const isReady = fontsReady && status !== 'loading';

    useEffect(() => {
        if (isReady) SplashScreen.hideAsync();
    }, [isReady]);

    if (!isReady) return null;

    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Protected guard={status === 'guest'}>
                <Stack.Screen name="index" />
            </Stack.Protected>
            <Stack.Protected guard={status === 'locked'}>
                <Stack.Screen name="unlock" />
            </Stack.Protected>
            <Stack.Protected guard={status === 'authenticated'}>
                <Stack.Screen name="(tabs)" />
                <Stack.Screen name="transfer" />
                <Stack.Screen name="confirm-transfer" />
            </Stack.Protected>
        </Stack>
    )
}

export default function RootLayout() {
    const [loaded, error] = useFonts([
        {
            fontFamily: 'HankenGrotesk',
            fontDefinitions: [
                { path: HankenGrotesk_400Regular, weight: 400, style: 'normal' },
                { path: HankenGrotesk_500Medium, weight: 500, style: 'normal' },
                { path: HankenGrotesk_700Bold, weight: 700, style: 'normal' },
            ],
        },
    ]);

    return (
        <QueryClientProvider client={queryClient}>
            <PaperProvider theme={theme}>
                <SessionProvider>
                    <RootNavigator fontsReady={loaded || Boolean(error)} />
                    <SessionExpiredDialog />
                </SessionProvider>
                <StatusBar style="dark" />
            </PaperProvider>
        </QueryClientProvider>
    )
}