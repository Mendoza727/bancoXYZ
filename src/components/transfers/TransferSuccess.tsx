import { StyleSheet, View } from 'react-native';
import { Icon, useTheme } from 'react-native-paper';
import { DataRow } from '@/components/transfers/DataRow';
import { AppButton } from '@/components/ui/AppButton';
import { AppText } from '@/components/ui/AppText';
import { formatLongDate } from '@/config/helpers/date';
import { formatMoney, formatWholeMoney } from '@/config/helpers/format.money';
import { useBalance } from '@/hooks/balance/useBalance';

interface TransferSuccessProps {
    amount: number;
    name: string;
    date: string;
    isScheduled: boolean;
    onDone: () => void;
}

export function TransferSuccess({ amount, name, date, isScheduled, onDone }: TransferSuccessProps) {
    const { colors } = useTheme();
    const { data: balance, isFetching, isError } = useBalance();
    // solo mostramos el saldo cuando ya es el nuevo
    const showBalance = !isScheduled && !isFetching && !isError;

    return (
        <View style={styles.container}>
            <View style={styles.center}>
                <Icon source="check-circle-outline" size={80} color={colors.primary} />
                <AppText variant="headlineSmall" style={styles.title}>
                    {isScheduled ? 'Agendaste' : 'Enviaste'} {formatWholeMoney(amount)}
                </AppText>
                <AppText style={{ color: colors.onSurfaceVariant }}>a {name}</AppText>

                <View style={styles.rows}>
                    <DataRow label="Fecha" value={formatLongDate(date)} />
                    {showBalance && balance && <DataRow label="Nuevo saldo" value={formatMoney(balance.amount)} />}
                </View>
            </View>

            <AppButton onPress={onDone}>Volver al inicio</AppButton>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
    title: { fontWeight: '700', marginTop: 16 },
    rows: { alignSelf: 'stretch', marginTop: 32 },
});