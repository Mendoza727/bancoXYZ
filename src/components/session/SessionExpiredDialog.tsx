import { StyleSheet, View } from 'react-native';
import { Dialog, Icon, Portal, useTheme } from 'react-native-paper';
import { AppButton } from '@/components/ui/AppButton';
import { AppText } from '@/components/ui/AppText';
import { useSession } from '@/providers/SessionProvider';

export function SessionExpiredDialog() {
    const { colors } = useTheme();
    const { hasExpired, dismissExpired } = useSession();

    return (
        <Portal>
            <Dialog
                visible={hasExpired}
                dismissable={false}
                onDismiss={dismissExpired}
                style={[styles.dialog, { backgroundColor: colors.surface }]}
            >
                <View style={styles.content}>
                    <Icon source="lock-outline" size={32} color={colors.primary} />
                    <AppText variant="headlineSmall" accessibilityRole="header" style={styles.title}>
                        Tu sesión terminó
                    </AppText>
                    <AppText style={{ color: colors.onSurfaceVariant }}>
                        Por seguridad, la sesión dura una hora. Entra de nuevo con tu contraseña para continuar
                    </AppText>
                    <AppButton style={styles.button} onPress={dismissExpired}>Entrar de nuevo</AppButton>
                </View>
            </Dialog>
        </Portal>
    );
}

const styles = StyleSheet.create({
    dialog: { borderRadius: 20, marginHorizontal: 20 },
    content: { padding: 24, gap: 8 },
    title: { fontWeight: '700' },
    button: { marginTop: 16 },
});
