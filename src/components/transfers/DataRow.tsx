import { StyleSheet, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppText } from '@/components/ui/AppText';

export function DataRow({ label, value }: { label: string; value: string }) {
  const { colors } = useTheme();

  return (
    <View style={[styles.row, { borderColor: colors.surfaceVariant }]}>
      <AppText variant="labelLarge" style={{ color: colors.onSurfaceVariant }}>{label}</AppText>
      <AppText variant="titleMedium" style={styles.value}>{value}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingVertical: 16, borderBottomWidth: 1 },
  value: { flex: 1, textAlign: 'right' },
});