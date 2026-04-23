import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(onboarding)" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="attendance" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="lms" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="pre-registration" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="digital-id" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="notifications" options={{ animation: 'slide_from_right' }} />
      </Stack>
    </>
  );
}
