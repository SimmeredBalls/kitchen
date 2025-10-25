// App/(kitchen)/_layout.jsx
import { Stack } from 'expo-router';

export default function KitchenLayout() {
  return (
    <Stack screenOptions={{ headerStyle: { backgroundColor: '#f0f8ff' } }}>
      <Stack.Screen name="index" options={{ title: 'Kitchen Main' }} />
    </Stack>
  );
}