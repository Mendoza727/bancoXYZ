import { StyleSheet } from 'react-native';
import { Button, type ButtonProps } from 'react-native-paper';

type appButtonProps = Omit<ButtonProps, 'ref'>;

export function AppButton({ mode = 'contained', loading, disabled, style, ...props }: appButtonProps) {
    return (
        <Button
            mode={mode}
            loading={loading}
            disabled={disabled || loading}
            style={[styles.button, style]}
            contentStyle={styles.content}
            {...props}
        />
    )
}

const styles = StyleSheet.create({
    button: {
        borderRadius: 12, 
    },
    content: {
        minHeight: 48,
    },
});