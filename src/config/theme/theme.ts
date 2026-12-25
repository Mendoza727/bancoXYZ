import { MD3LightTheme, type MD3Theme, configureFonts } from "react-native-paper";


export const theme: MD3Theme = {
  ...MD3LightTheme,
  roundness: 3,
  fonts: configureFonts({ config: { fontFamily: 'HankenGrotesk' } }),
  colors: {
    ...MD3LightTheme.colors,
    primary: '#0B5D4B',
    inversePrimary: '#C8F169',
    onPrimary: '#FFFFFF',
    background: '#F6F7F4',
    onBackground: '#0E1B17',
    surface: '#FFFFFF',
    inverseSurface: '#0E2A23',
    onSurface: '#0E1B17',
    inverseOnSurface: '#FFFFFF',
    onSurfaceVariant: '#4A5A54', // texto secundario
    outline: '#75857F',          // bordes
    error: '#A8201A',
    errorContainer: '#FDECEA',   // fondo de error
    primaryContainer: '#E1F3EC',    // enviada, fondo
    onPrimaryContainer: '#0B5D4B',
    tertiaryContainer: '#FFF1DB',   // agendada, fondo
    onTertiaryContainer: '#7A4300',
    surfaceVariant: '#DDE3DF',      // bloques de carga
  },
};