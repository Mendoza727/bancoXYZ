import { StyleSheet, View } from 'react-native';
import { HelperText, TextInput, useTheme, type TextInputProps } from 'react-native-paper';
import { AppText } from '@/components/ui/AppText';

type AppInputProps = Omit<TextInputProps, 'ref' | 'error' | 'mode' | 'label'> & {
  label: string;
  errorMessage?: string;
};

export function AppInput({ label, errorMessage, ...props }: AppInputProps) {
  const { colors } = useTheme();
  const hasError = Boolean(errorMessage);

  return (
    <View style={styles.container}>
      <AppText variant="labelLarge">{label}</AppText>
      <TextInput
        mode="outlined"
        accessibilityLabel={label}
        error={hasError}
        outlineStyle={styles.outline}
        style={{ backgroundColor: colors.surface }}
        {...props}
      />
      {hasError && <HelperText type="error">{errorMessage}</HelperText>}
    </View>
  );
}
const styles = StyleSheet.create({
  outline: { borderRadius: 12 },
  container: { gap: 6}
});