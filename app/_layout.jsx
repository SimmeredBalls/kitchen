import { PizzaProvider } from '../context/PizzaContext';
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <PizzaProvider>
        <Stack>
            <Stack.Screen name="index" options={{ title: 'Welcome' }} />
            <Stack.Screen name="(kitchen)" options={{ headerShown: false }} />
            <Stack.Screen name="(dining)" options={{ headerShown: false }} />
        </Stack>
    </PizzaProvider>
  );
}