import { MD3LightTheme, type MD3Theme, configureFonts } from "react-native-paper";


export const theme: MD3Theme = {
  ...MD3LightTheme,
  roundness: 3,
  fonts: configureFonts({ config: { fontFamily: 'HankenGrotesk' } }),
  colors: {
    ...MD3LightTheme.colors,
    primary: '#0B5D4B',
    onPrimary: '#FFFFFF',
    background: '#F6F7F4',
    onBackground: '#0E1B17',
    surface: '#FFFFFF',
    onSurface: '#0E1B17',
    onSurfaceVariant: '#4A5A54', // texto secundario
    outline: '#75857F',          // bordes
    error: '#A8201A',
    errorContainer: '#FDECEA',   // fondo de error
  },
};