import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Icon, useTheme } from 'react-native-paper';
import { AppDatePicker } from '@/components/ui/AppDatePicker';
import { AppText } from '@/components/ui/AppText';
import { DateButton } from '@/components/ui/DateButton';
import { formatLongDate, getTomorrowInBogota } from '@/config/helpers/date';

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
                    <DateButton label="Fecha" text={formatLongDate(value)} onPress={() => setIsOpen(true)} />

                    <View style={styles.note}>
                        <Icon source="information-outline" size={20} color={colors.onSurfaceVariant} />
                        <AppText variant="labelLarge" style={[styles.noteText, { color: colors.onSurfaceVariant }]}>
                            Se descontará ese día si tienes saldo suficiente
                        </AppText>
                    </View>

                    {isOpen && (
                        <AppDatePicker
                            value={value}
                            minimumDate={getTomorrowInBogota()}
                            onChange={onChange}
                            onClose={() => setIsOpen(false)}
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
    note: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    noteText: { flex: 1 },
});