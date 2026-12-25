import { StyleSheet, View } from 'react-native';
import { Icon, useTheme } from 'react-native-paper';
import { TransferRow } from '@/components/transfers/TransferRow';
import { AppButton } from '@/components/ui/AppButton';
import { AppText } from '@/components/ui/AppText';
import { useTransfers } from '@/hooks/transfers/useTransfers';
import { router } from 'expo-router';

export function LatestTransfers() {
    const { colors } = useTheme();
    const { data, isPending, refetch } = useTransfers();

    if (data?.length === 0) {
        return (
            <View style={styles.empty}>
                <View style={[styles.emptyIcon, { backgroundColor: colors.primaryContainer }]}>
                    <Icon source="swap-horizontal" size={32} color={colors.primary} />
                </View>
                <AppText variant="titleMedium">Aún no tienes transferencias</AppText>
                <AppText style={{ color: colors.onSurfaceVariant }}>Cuando envíes dinero, lo verás aquí</AppText>
                {/* TODO: abrir la pantalla de transferir cuando exista */}
                <AppButton
                    buttonColor={colors.inversePrimary}
                    textColor={colors.onSurface}
                    style={styles.emptyButton}
                    onPress={() => router.push('/transfer')}
                >
                    Hacer una transferencia
                </AppButton>
            </View>
        );
    }

    return (
        <View style={styles.section}>
            <AppText variant="titleMedium">Últimas transferencias</AppText>

            {isPending ? (
                <View accessibilityLabel="Cargando transferencias" style={styles.section}>
                    {[0, 1, 2, 3].map((item) => (
                        <View key={item} style={[styles.skeleton, { backgroundColor: colors.surfaceVariant }]} />
                    ))}
                </View>
            ) : data ? (
                data.slice(0, 4).map((transfer, index) => (
                    <TransferRow
                        key={`${transfer.payee.document}-${transfer.date}-${transfer.amount}-${index}`}
                        transfer={transfer}
                    />
                ))
            ) : (
                <View>
                    <AppText>No pudimos cargar tus transferencias</AppText>
                    <AppButton mode="text" onPress={() => refetch()}>Reintentar</AppButton>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    section: { gap: 20 },
    skeleton: { height: 44, borderRadius: 12 },
    empty: { alignItems: 'center', gap: 8, paddingVertical: 48 },
    emptyIcon: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center' },
    emptyButton: { marginTop: 16 },
});