import { useState } from 'react';
import DateTimePicker from '@expo/ui/community/datetime-picker';
import { Pressable, StyleSheet, View } from 'react-native';
import { Icon, useTheme } from 'react-native-paper';
import { AppText } from '@/components/ui/AppText';
import { formatLongDate, fromLocalDate, getTomorrowInBogota, toLocalDate } from '@/config/helpers/date';

interface WhenPickerProps {
    value: string | null; // null = hoy
    onChange: (date: string | null) => void;
}

export function WhenPicker({ value, onChange }: WhenPickerProps) {
    const { colors } = useTheme();
    const [isOpen, setIsOpen] = useState(false);

    const options = [
        { label: 'Hoy', isSelected: value === null, onPress: () => onChange(null) },
        { label: 'Otra fecha', isSelected: value !== null, onPress: () => onChange(value ?? getTomorrowInBogota()) },
    ];

    return (
        <View style={styles.container}>
            <AppText variant="labelLarge">¿Cuándo?</AppText>

            <View accessibilityRole="radiogroup" style={[styles.options, { backgroundColor: colors.surfaceVariant }]}>
                {options.map(({ label, isSelected, onPress }) => (
                    <Pressable
                        key={label}
                        accessibilityRole="radio"
                        accessibilityState={{ checked: isSelected }}
                        onPress={onPress}
                        style={[styles.option, isSelected && { backgroundColor: colors.primary }]}
                    >
                        <AppText variant="titleMedium" style={{ color: isSelected ? colors.onPrimary : colors.onSurface }}>
                            {label}
                        </AppText>
                    </Pressable>
                ))}
            </View>

            {value !== null && (
                <>
                    <AppText variant="labelLarge">Fecha</AppText>
                    <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`Fecha: ${formatLongDate(value)}`}
                        onPress={() => setIsOpen(true)}
                        style={[styles.field, { backgroundColor: colors.surface, borderColor: colors.outline }]}
                    >
                        <AppText>{formatLongDate(value)}</AppText>
                        <Icon source="calendar-blank-outline" size={20} color={colors.onSurfaceVariant} />
                    </Pressable>

                    <View style={styles.note}>
                        <Icon source="information-outline" size={20} color={colors.onSurfaceVariant} />
                        <AppText variant="labelLarge" style={[styles.noteText, { color: colors.onSurfaceVariant }]}>
                            Se descontará ese día si tienes saldo suficiente
                        </AppText>
                    </View>

                    {isOpen && (
                        <DateTimePicker
                            mode="date"
                            display="inline"
                            presentation="dialog"
                            value={toLocalDate(value)}
                            minimumDate={toLocalDate(getTomorrowInBogota())}
                            accentColor={colors.primary}
                            locale="es_CO"
                            positiveButton={{ label: 'Aceptar' }}
                            negativeButton={{ label: 'Cancelar' }}
                            onValueChange={(_event, date) => {
                                setIsOpen(false);
                                onChange(fromLocalDate(date));
                            }}
                            onDismiss={() => setIsOpen(false)}
                        />
                    )}
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { gap: 8 },
    options: { flexDirection: 'row', gap: 4, padding: 4, borderRadius: 12 },
    option: { flex: 1, minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 10 },
    field: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        minHeight: 48, paddingHorizontal: 16, borderRadius: 12, borderWidth: 1,
    },
    note: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    noteText: { flex: 1 },
});