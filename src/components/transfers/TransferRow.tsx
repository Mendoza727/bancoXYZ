import { StyleSheet, View } from 'react-native';
import { Icon, useTheme } from 'react-native-paper';
import { AppText } from '@/components/ui/AppText';
import { formatDate } from '@/config/helpers/date';
import { formatMoney } from '@/config/helpers/format.money';
import { getInitials, getShortName } from '@/config/helpers/name';
import type { Transfer } from '@/domain/entities/transfer';

export function TransferRow({ transfer }: { transfer: Transfer }) {
    const { colors } = useTheme();
    const isScheduled = transfer.status === 'scheduled';
    const badgeColor = isScheduled ? colors.onTertiaryContainer : colors.onPrimaryContainer;
    const badgeBackground = isScheduled ? colors.tertiaryContainer : colors.primaryContainer;

    return (
        <View style={styles.row}>
            <View style={[styles.avatar, { backgroundColor: colors.primaryContainer }]}>
                <AppText variant="labelLarge" style={{ color: colors.onPrimaryContainer }}>
                    {getInitials(transfer.payee.name)}
                </AppText>
            </View>

            <View style={styles.info}>
                <AppText variant="titleMedium" numberOfLines={1}>{getShortName(transfer.payee.name)}</AppText>
                <AppText variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
                    {formatDate(transfer.date)}
                </AppText>
            </View>

            <View style={styles.amount}>
                <AppText variant="titleMedium">{formatMoney(transfer.amount)}</AppText>
                <View style={[styles.badge, { backgroundColor: badgeBackground }]}>
                    <Icon source={isScheduled ? 'clock-outline' : 'check'} size={16} color={badgeColor} />
                    <AppText variant="labelMedium" style={{ color: badgeColor }}>
                        {isScheduled ? 'Scheduled' : 'Completed'}
                    </AppText>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    avatar: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
    info: { flex: 1 },
    amount: { alignItems: 'flex-end', gap: 4 },
    badge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 12 },
});