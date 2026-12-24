import { StyleSheet } from 'react-native';
import { IconButton, type IconButtonProps } from 'react-native-paper';


// boton sin texto necesita etiquesta para lectores de pantala
type AppIconButtonProps = Omit<IconButtonProps, 'ref' | 'accessibilityLabel'> & {
  accessibilityLabel: string;
};

export function AppIconButton({ size = 24, style, ...props}: AppIconButtonProps) {
    return <IconButton size={size} style={[styles.button, style]} {...props} />;
}

const styles = StyleSheet.create({
    button: {
        width: 48,
        height: 48
    }
});