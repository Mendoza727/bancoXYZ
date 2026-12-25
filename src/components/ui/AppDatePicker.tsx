import { DateTimePicker } from '@expo/ui/community/datetime-picker';
import { useTheme } from 'react-native-paper';
import { fromLocalDate, toLocalDate } from '@/config/helpers/date';

interface AppDatePickerProps {
    value: string; // AAAA-MM-DD, igual que las demás fechas
    minimumDate?: string;
    maximumDate?: string;
    onChange: (date: string) => void;
    onClose: () => void;
}

// único archivo que conoce el selector: el resto de la app usa fechas como texto
export function AppDatePicker({ value, minimumDate, maximumDate, onChange, onClose }: AppDatePickerProps) {
    const { colors } = useTheme();

    return (
        <DateTimePicker
            mode="date"
            display="inline"
            presentation="dialog"
            value={toLocalDate(value)}
            minimumDate={minimumDate ? toLocalDate(minimumDate) : undefined}
            maximumDate={maximumDate ? toLocalDate(maximumDate) : undefined}
            accentColor={colors.primary}
            locale="es_CO"
            positiveButton={{ label: 'Aceptar' }}
            negativeButton={{ label: 'Cancelar' }}
            onValueChange={(_event, date) => {
                onClose();
                onChange(fromLocalDate(date));
            }}
            onDismiss={onClose}
        />
    );
}
