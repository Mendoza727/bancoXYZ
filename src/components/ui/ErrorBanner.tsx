import { StyleSheet, View } from 'react-native';
import { Icon, useTheme } from 'react-native-paper';
import { AppText } from '@/components/ui/AppText';

export function ErrorBanner({ message }: { message: string }) {
  const { colors } = useTheme();

  return (
    <View accessibilityRole="alert" style={[styles.container, { backgroundColor: colors.errorContainer }]}>
      <Icon source="alert-circle-outline" size={24} color={colors.error} />
      <AppText variant="labelLarge" style={[styles.text, { color: colors.error }]}>
        {message}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', gap: 12, paddingHorizontal: 16, paddingVertical: 12, borderRadius: 12 },
  text: { flex: 1 }
});