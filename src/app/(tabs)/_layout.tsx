import { Tabs } from 'expo-router';
import { Icon, useTheme } from 'react-native-paper';

export default function TabsLayout() {
  const { colors, fonts } = useTheme();

  function tabIcon(source: string) {
    return function TabIcon({ focused, size }: { focused: boolean; size: number }) {
      return <Icon source={source} size={size} color={focused ? colors.primary : colors.onSurfaceVariant} />;
    };
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.onSurfaceVariant,
        tabBarStyle: { backgroundColor: colors.surface },
        tabBarLabelStyle: { fontFamily: fonts.labelMedium.fontFamily },
      }}
    >
      <Tabs.Screen name="home" options={{ title: 'Inicio', tabBarIcon: tabIcon('home-outline') }} />
      <Tabs.Screen name="transfers" options={{ title: 'Transferencias', tabBarIcon: tabIcon('swap-horizontal') }} />
    </Tabs>
  );
}