import { StyleSheet, TextInput, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppButton } from '@/components/ui/AppButton';
import { AppText } from '@/components/ui/AppText';
import { formatMoney, formatWholeMoney, parseWholeMoney } from '@/config/helpers/format.money';

interface AmountInputProps {
    value: number;
    onChange: (value: number) => void;
    balance?: number;
}

export function AmountInput({ value, onChange, balance }: AmountInputProps) {
    const { colors, fonts } = useTheme();
    const isOver = balance !== undefined && value > balance;

    return (
        <View style={styles.container}>
            <AppText variant="labelLarge" style={{ color: colors.onSurfaceVariant }}>Valor</AppText>

            <TextInput
                accessibilityLabel="Valor"
                value={value > 0 ? formatWholeMoney(value) : ''}
                onChangeText={(text) => onChange(parseWholeMoney(text))}
                placeholder="$ 0"
                placeholderTextColor={colors.onSurfaceVariant}
                keyboardType="number-pad"
                style={[
                    styles.input,
                    {
                        fontFamily: fonts.bodyLarge.fontFamily,
                        color: isOver ? colors.error : colors.onSurface,
                        borderColor: isOver ? colors.error : colors.outline,
                    },
                ]}
            />

            {balance !== undefined && (
                <AppText variant="labelLarge" style={{ color: isOver ? colors.error : colors.onSurfaceVariant }}>
                    {isOver
                        ? `No te alcanza el saldo. Tienes ${formatMoney(balance)} disponibles`
                        : `Disponible: ${formatMoney(balance)}`}
                </AppText>
            )}

            {isOver && (
                <AppButton mode="text" style={styles.useAll} onPress={() => onChange(Math.floor(balance))}>
                    Usar todo el saldo
                </AppButton>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { gap: 8 },
    input: { fontSize: 40, fontWeight: '700', borderBottomWidth: 2, paddingVertical: 4 },
    useAll: { alignSelf: 'flex-start' },
});