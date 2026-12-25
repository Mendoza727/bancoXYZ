import { Pressable, StyleSheet, View } from 'react-native';
import { Icon, useTheme } from 'react-native-paper';
import { AppText } from '@/components/ui/AppText';

interface DateButtonProps {
    label: string;
    text: string;
    onPress: () => void;
}

export function DateButton({ label, text, onPress }: DateButtonProps) {
    const { colors } = useTheme();

    return (
        <View style={styles.container}>
            <AppText variant="labelLarge">{label}</AppText>
            <Pressable
                accessibilityRole="button"
                accessibilityLabel={`${label}: ${text}`}
                onPress={onPress}
                style={[styles.field, { backgroundColor: colors.surface, borderColor: colors.outline }]}
            >
                <AppText>{text}</AppText>
                <Icon source="calendar-blank-outline" size={20} color={colors.onSurfaceVariant} />
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { gap: 8 },
    field: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        minHeight: 48, paddingHorizontal: 16, borderRadius: 12, borderWidth: 1,
    },
});
