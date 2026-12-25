import { useState } from 'react';
import { KeyboardAvoidingView, Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppButton } from '@/components/ui/AppButton';
import { AppDatePicker } from '@/components/ui/AppDatePicker';
import { AppIconButton } from '@/components/ui/AppIconButton';
import { AppInput } from '@/components/ui/AppInput';
import { AppText } from '@/components/ui/AppText';
import { DateButton } from '@/components/ui/DateButton';
import { formatDate, getLast30Days, getMonthRange, getTodayInBogota } from '@/config/helpers/date';
import { formatWholeMoney, parseWholeMoney } from '@/config/helpers/format.money';
import { EMPTY_FILTERS, filterTransfers, type TransferFilters } from '@/config/helpers/transfer.filters';
import type { Transfer } from '@/domain/entities/transfer';

interface FilterSheetProps {
    transfers: Transfer[];
    filters: TransferFilters;
    onApply: (filters: TransferFilters) => void;
    onClose: () => void;
}

function toMoneyText(value: number | null): string {
    return value === null ? '' : formatWholeMoney(value);
}

// campo vacío o en cero = sin límite
function toAmount(text: string): number | null {
    return parseWholeMoney(text) || null;
}

export function FilterSheet({ transfers, filters, onApply, onClose }: FilterSheetProps) {
    const { colors } = useTheme();
    const insets = useSafeAreaInsets();
    // borrador: la lista solo cambia al tocar "Ver resultados"
    const [draft, setDraft] = useState(filters);
    const [openDate, setOpenDate] = useState<'from' | 'to' | null>(null);

    const { minAmount, maxAmount, from, to } = draft;
    const today = getTodayInBogota();
    const presets = [
        { label: 'Este mes', range: getMonthRange(today) },
        { label: 'Últimos 30 días', range: getLast30Days(today) },
    ];

    const isAmountInvalid = minAmount !== null && maxAmount !== null && minAmount > maxAmount;
    const count = filterTransfers(transfers, draft).length;

    function change(changes: Partial<TransferFilters>) {
        setDraft((current) => ({ ...current, ...changes }));
    }

    return (
        <Modal transparent statusBarTranslucent navigationBarTranslucent animationType="fade" onRequestClose={onClose}>
            <KeyboardAvoidingView behavior="padding" style={styles.overlay}>
                <Pressable accessibilityRole="button" accessibilityLabel="Cerrar filtros" style={styles.backdrop} onPress={onClose} />

                <View style={[styles.sheet, { backgroundColor: colors.surface, paddingBottom: insets.bottom + 16 }]}>
                    <View style={styles.header}>
                        <AppText variant="headlineSmall" style={styles.bold}>Filtrar</AppText>
                        <AppIconButton icon="close" accessibilityLabel="Cerrar" onPress={onClose} />
                    </View>

                    <ScrollView style={styles.scroll} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
                        <AppInput
                            label="Nombre del destinatario"
                            value={draft.name}
                            onChangeText={(name) => change({ name })}
                            autoCorrect={false}
                        />

                        <View style={styles.row}>
                            <View style={styles.half}>
                                <AppInput
                                    label="Valor mínimo"
                                    value={toMoneyText(minAmount)}
                                    onChangeText={(text) => change({ minAmount: toAmount(text) })}
                                    placeholder="$ 0"
                                    keyboardType="number-pad"
                                />
                            </View>
                            <View style={styles.half}>
                                <AppInput
                                    label="Valor máximo"
                                    value={toMoneyText(maxAmount)}
                                    onChangeText={(text) => change({ maxAmount: toAmount(text) })}
                                    placeholder="Sin límite"
                                    keyboardType="number-pad"
                                    errorMessage={isAmountInvalid ? 'No puede ser menor que el mínimo' : undefined}
                                />
                            </View>
                        </View>

                        <View style={styles.presets}>
                            {presets.map(({ label, range }) => {
                                const isSelected = from === range.from && to === range.to;

                                return (
                                    <AppButton
                                        key={label}
                                        mode={isSelected ? 'contained' : 'outlined'}
                                        icon={isSelected ? 'check' : undefined}
                                        accessibilityState={{ selected: isSelected }}
                                        // tocar el elegido lo quita
                                        onPress={() => change(isSelected ? { from: null, to: null } : range)}
                                    >
                                        {label}
                                    </AppButton>
                                );
                            })}
                        </View>

                        <View style={styles.row}>
                            <View style={styles.half}>
                                <DateButton label="Desde" text={from ? formatDate(from) : 'Elegir'} onPress={() => setOpenDate('from')} />
                            </View>
                            <View style={styles.half}>
                                <DateButton label="Hasta" text={to ? formatDate(to) : 'Elegir'} onPress={() => setOpenDate('to')} />
                            </View>
                        </View>

                        {openDate && (
                            <AppDatePicker
                                key={openDate}
                                value={draft[openDate] ?? (openDate === 'from' ? to : from) ?? today}
                                // así "desde" nunca queda después de "hasta"
                                minimumDate={openDate === 'to' ? (from ?? undefined) : undefined}
                                maximumDate={openDate === 'from' ? (to ?? undefined) : undefined}
                                onChange={(date) => change({ [openDate]: date })}
                                onClose={() => setOpenDate(null)}
                            />
                        )}
                    </ScrollView>

                    <AppButton disabled={isAmountInvalid} onPress={() => onApply(draft)}>
                        {count === 1 ? 'Ver 1 resultado' : `Ver ${count} resultados`}
                    </AppButton>
                    <AppButton mode="text" onPress={() => setDraft(EMPTY_FILTERS)}>Limpiar filtros</AppButton>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: { flex: 1, justifyContent: 'flex-end' },
    backdrop: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(14,27,23,0.5)' },
    sheet: { maxHeight: '90%', borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingHorizontal: 20, paddingTop: 16, gap: 8 },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    bold: { fontWeight: '700' },
    scroll: { flexGrow: 0, flexShrink: 1 },
    content: { gap: 20, paddingBottom: 16 },
    row: { flexDirection: 'row', gap: 12 },
    half: { flex: 1 },
    presets: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
});
