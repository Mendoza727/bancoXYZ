import { useEffect, useEffectEvent, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, View } from 'react-native';
import { Icon, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '@/components/ui/AppButton';
import { AppText } from '@/components/ui/AppText';
import { useSession } from '@/providers/SessionProvider';

export function UnlockScreen() {
    const { colors } = useTheme();
    const { userName, unlock, signOut } = useSession();
    const [isChecking, setIsChecking] = useState(true);
    const [hasFailed, setHasFailed] = useState(false);
    const firstName = userName?.split(' ')[0];
    const textColor = { color: colors.inverseOnSurface };

    function showResult(isConfirmed: boolean) {
        setHasFailed(!isConfirmed);
        setIsChecking(false);
    }

    function handleUnlock() {
        if (isChecking) return;
        setIsChecking(true);
        unlock().then(showResult);
    }

    // pide la huella apenas se abre, sin un toque extra
    const unlockOnOpen = useEffectEvent(() => {
        unlock().then(showResult);
    });
    useEffect(() => {
        unlockOnOpen();
    }, []);

    return (
        <SafeAreaView style={[styles.screen, { backgroundColor: colors.inverseSurface }]}>
            <StatusBar style="light" />

            <View style={styles.header}>
                <AppText variant="labelLarge" style={textColor}>BancoXYZ</AppText>
                <AppText variant="headlineSmall" style={[styles.bold, textColor]}>
                    {firstName ? `Hola de nuevo, ${firstName}` : 'Hola de nuevo'}
                </AppText>
            </View>

            <View accessibilityLiveRegion="polite" style={styles.center}>
                <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Usar huella o Face ID"
                    onPress={handleUnlock}
                    style={[styles.sensor, { borderColor: colors.inversePrimary }]}
                >
                    <Icon source="fingerprint" size={56} color={colors.inverseOnSurface} />
                </Pressable>
                <AppText style={[styles.message, textColor]}>
                    {hasFailed
                        ? 'No pudimos reconocerte. Intenta de nuevo o usa tu contraseña'
                        : 'Usa tu huella o Face ID para entrar'}
                </AppText>
            </View>

            <AppButton
                buttonColor={colors.inversePrimary}
                textColor={colors.onSurface}
                onPress={handleUnlock}
            >
                Desbloquear
            </AppButton>
            <AppButton mode="text" textColor={colors.inverseOnSurface} onPress={signOut}>
                Usar contraseña
            </AppButton>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, paddingHorizontal: 20, paddingVertical: 24, gap: 12 },
    header: { alignItems: 'center', gap: 24, paddingTop: 24 },
    bold: { fontWeight: '700' },
    center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 24 },
    sensor: { width: 128, height: 128, borderRadius: 64, borderWidth: 4, alignItems: 'center', justifyContent: 'center' },
    message: { textAlign: 'center', maxWidth: 280 },
});
