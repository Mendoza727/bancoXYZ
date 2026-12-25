import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Switch, TextInput, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '@/components/ui/AppButton';
import { AppInput } from '@/components/ui/AppInput';
import { AppText } from '@/components/ui/AppText';
import { ErrorBanner } from '@/components/ui/ErrorBanner';
import { HttpError } from '@/config/adapters/http/http-error';
import { useBiometricsAvailable } from '@/hooks/auth/useBiometricsAvailable';
import { useLogin } from '@/hooks/auth/useLogin';
import { useSession } from '@/providers/SessionProvider';

function getErrorMessage(error: Error) {
    if (error instanceof HttpError && error.status === 401) {
        return 'Correo o contraseña incorrectos. Revísalos e intenta de nuevo';
    }
    return error.message;
}

export function LoginScreen() {
    const { colors } = useTheme();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const session = useSession();
    const isBiometricsAvailable = useBiometricsAvailable();
    const [wantsBiometrics, setWantsBiometrics] = useState(session.usesBiometrics);
    const { mutate, isPending, error } = useLogin(isBiometricsAvailable && wantsBiometrics);

    function handleSubmit() {
        mutate({ email: email.trim(), password });
    }

    const canSubmit = email.trim() !== '' && password !== '';

    return (
        <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
            <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
                <AppText variant="titleMedium" style={styles.bold}>BancoXYZ</AppText>
                <AppText variant="headlineSmall" style={[styles.bold, styles.title]}>
                    Hola, entra a tu cuenta
                </AppText>

                <AppInput
                    label="Correo"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoComplete="email"
                    autoCapitalize="none"
                    autoCorrect={false}
                />

                <AppInput
                    label="Contraseña"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    autoComplete="current-password"
                    autoCapitalize="none"
                    right={
                        <TextInput.Icon
                            icon={showPassword ? 'eye-off-outline' : 'eye-outline'}
                            accessibilityLabel={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                            onPress={() => setShowPassword(!showPassword)}
                        />
                    }
                />

                {isBiometricsAvailable && (
                    <View style={styles.biometrics}>
                        <AppText variant="labelLarge" style={styles.biometricsLabel}>
                            Usar huella o Face ID la próxima vez
                        </AppText>
                        <Switch
                            accessibilityLabel="Usar huella o Face ID la próxima vez"
                            value={wantsBiometrics}
                            onValueChange={setWantsBiometrics}
                        />
                    </View>
                )}

                {error && <ErrorBanner message={getErrorMessage(error)} />}

                <AppButton
                    loading={isPending}
                    disabled={!canSubmit}
                    onPress={handleSubmit}
                >
                    {isPending ? 'Entrando...' : 'Entrar'}
                </AppButton>
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    screen: { flex: 1 },
    content: { paddingHorizontal: 20, paddingVertical: 32, gap: 20 },
    title: { marginVertical: 12 },
    bold: { fontWeight: '700' },
    biometrics: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48 },
    biometricsLabel: { flex: 1 },
});