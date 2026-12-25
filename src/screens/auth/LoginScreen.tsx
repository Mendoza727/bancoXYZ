import { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { TextInput, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '@/components/ui/AppButton';
import { AppInput } from '@/components/ui/AppInput';
import { AppText } from '@/components/ui/AppText';
import { ErrorBanner } from '@/components/ui/ErrorBanner';
import { HttpError } from '@/config/adapters/http/http-error';
import { useLogin } from '@/hooks/auth/useLogin';
import { router } from 'expo-router';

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
    const { mutate, isPending, error } = useLogin();

    function handleSubmit() {
        mutate(
            { email: email.trim(), password },
            {
                onSuccess: () => {
                    router.replace('/home');
                }
            }
        )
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

                {error && <ErrorBanner message={getErrorMessage(error)} />}

                <AppButton
                    loading={isPending}
                    disabled={!canSubmit}
                    onPress={handleSubmit}
                >
                    {isPending ? 'Entrando...' : 'iniciar sesión'}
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
});