import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { PaperProvider } from 'react-native-paper';
import { theme } from '@/config/theme/theme';

import { useFonts } from 'expo-font';
import { HankenGrotesk_400Regular } from '@expo-google-fonts/hanken-grotesk/400Regular';
import { HankenGrotesk_500Medium } from '@expo-google-fonts/hanken-grotesk/500Medium';
import { HankenGrotesk_700Bold } from '@expo-google-fonts/hanken-grotesk/700Bold';

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 1
        },
    },
});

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

    if (!loaded && !error) return null;

    return (
        <QueryClientProvider client={queryClient}>
            <PaperProvider theme={theme}>
                <Stack screenOptions={{ headerShown: false }} />
                <StatusBar style="dark" />
            </PaperProvider>
        </QueryClientProvider>
    )
}