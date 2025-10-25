
import { Stack } from 'expo-router';

export default function DiningLayout() {
  return (
    <Stack screenOptions={{ headerStyle: { backgroundColor: '#fff0f5' } }}>
      <Stack.Screen name="index" options={{ title: 'Dining Main' }} />
    </Stack>
  );
}