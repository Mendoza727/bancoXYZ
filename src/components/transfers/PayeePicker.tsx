import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppText } from '@/components/ui/AppText';
import { getInitials, getShortName } from '@/config/helpers/name';
import type { Payee } from '@/config/helpers/payees';

interface PayeePickerProps {
  payees: Payee[];
  selected: string;
  onSelect: (document: string) => void;
}

export function PayeePicker({ payees, selected, onSelect }: PayeePickerProps) {
  const { colors } = useTheme();

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.list}>
      {payees.map((payee) => {
        const isSelected = payee.document === selected;

        return (
          <Pressable
            key={payee.document}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            onPress={() => onSelect(payee.document)}
            style={[styles.payee, { borderColor: isSelected ? colors.primary : 'transparent' }]}
          >
            <View style={[styles.avatar, { backgroundColor: isSelected ? colors.primary : colors.primaryContainer }]}>
              <AppText variant="titleMedium" style={{ color: isSelected ? colors.onPrimary : colors.onPrimaryContainer }}>
                {getInitials(payee.name)}
              </AppText>
            </View>
            <AppText variant="labelLarge" style={styles.name}>{getShortName(payee.name)}</AppText>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  list: { gap: 12 },
  payee: { width: 96, alignItems: 'center', gap: 8, padding: 10, borderRadius: 20, borderWidth: 2 },
  avatar: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  name: { textAlign: 'center' },
});