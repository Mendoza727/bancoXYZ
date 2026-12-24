import React from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { PaperProvider } from 'react-native-paper';

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 1
        },
    },
});

export default function RootLayout() {
    return (
        <QueryClientProvider client={queryClient}>
            <PaperProvider>
                <Stack screenOptions={{ headerShown: false }} />
                <StatusBar style="auto" />
            </PaperProvider>
        </QueryClientProvider>
    )
}