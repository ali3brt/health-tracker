import { Stack, Tabs } from 'expo-router';
import { StoreProvider } from '@/lib/useStore';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/components/Themed';

export default function RootLayout() {
  return (
    <StoreProvider>
      <Tabs screenOptions={{ tabBarActiveTintColor: colors.accent, headerTintColor: colors.text, headerStyle: { backgroundColor: colors.bg }, tabBarStyle: { backgroundColor: '#18181c' } }}>
        <Tabs.Screen name="index" options={{ title: 'Dashboard', tabBarIcon: ({ color, size }) => (<Ionicons name="stats-chart-outline" color={color} size={size} />) }} />
        <Tabs.Screen name="logs" options={{ title: 'Logs', href: '/logs/water', tabBarIcon: ({ color, size }) => (<Ionicons name="list-outline" color={color} size={size} />) }} />
        <Tabs.Screen name="settings" options={{ title: 'Settings', tabBarIcon: ({ color, size }) => (<Ionicons name="settings-outline" color={color} size={size} />) }} />
      </Tabs>
    </StoreProvider>
  );
}
