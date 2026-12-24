import { Text, type TextProps } from 'react-native-paper';

// quitamos ref por que los tipos de la libreria paper chocan al reenviarla
type AppTextProps = Omit<TextProps<never>, 'ref'>;

export function AppText({ variant = 'bodyMedium', ...props }: AppTextProps) {
    return <Text variant={variant} {...props} />;
}