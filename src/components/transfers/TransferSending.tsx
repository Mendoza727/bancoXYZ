import { StyleSheet, View } from 'react-native';
import { ActivityIndicator, useTheme } from 'react-native-paper';
import { AppText } from '@/components/ui/AppText';
import { formatWholeMoney } from '@/config/helpers/format.money';

export function TransferSending({ amount, name }: { amount: number; name: string }) {
    const { colors } = useTheme();

    return (
        <View accessibilityLiveRegion="polite" style={styles.container}>
            <ActivityIndicator size={72} color={colors.primary} />
            <AppText variant="headlineSmall" style={styles.title}>Enviando {formatWholeMoney(amount)}</AppText>
            <AppText style={{ color: colors.onSurfaceVariant }}>a {name}</AppText>
            <AppText style={{ color: colors.onSurfaceVariant }}>Esto toma unos segundos. No cierres la app</AppText>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8, padding: 20 },
    title: { fontWeight: '700', marginTop: 24 },
});