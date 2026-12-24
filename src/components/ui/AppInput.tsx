import { StyleSheet, View } from 'react-native';
import { HelperText, TextInput, type TextInputProps } from 'react-native-paper';

type AppInputProps = Omit<TextInputProps, 'ref' | 'error' | 'mode'> & {
  errorMessage?: string;
};

export function AppInput({ errorMessage, ...props }: AppInputProps) {
  const hasError = Boolean(errorMessage);

  return (
    <View>
      <TextInput mode="outlined" error={hasError} outlineStyle={styles.outline} {...props} />
      {hasError && <HelperText type="error">{errorMessage}</HelperText>}
    </View>
  );
}

const styles = StyleSheet.create({
  outline: { borderRadius: 12 },
});