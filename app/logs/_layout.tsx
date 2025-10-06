import { Stack } from 'expo-router';
import { colors } from '@/components/Themed';

export default function LogsLayout() {
  return (
    <Stack screenOptions={{ headerTintColor: 'white', headerStyle: { backgroundColor: colors.bg } }} />
  );
}
