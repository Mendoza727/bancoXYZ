import * as LocalAuthentication from 'expo-local-authentication';
import type { BiometricsAdapter } from '@/config/adapters/biometrics/biometrics.adapter';

export class LocalAuthenticationAdapter implements BiometricsAdapter {
    async isAvailable() {
        const level = await LocalAuthentication.getEnrolledLevelAsync();
        return level === LocalAuthentication.SecurityLevel.BIOMETRIC_STRONG;
    }

    async authenticate(message: string) {
        try {
            const { success } = await LocalAuthentication.authenticateAsync({
                promptMessage: message,
                cancelLabel: 'Cancelar',
                // en iPhone, vacío oculta el botón de usar el código
                fallbackLabel: '',
                // el PIN del celular no basta para entrar al banco
                disableDeviceFallback: true,
                // sin el desbloqueo facial por cámara de Android, que es menos seguro
                biometricsSecurityLevel: 'strong',
            });

            return success;
        } catch {
            // si el sensor falla, la identidad no quedó confirmada
            return false;
        }
    }
}
