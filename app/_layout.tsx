import { Stack } from 'expo-router';

// This is the root layout - similar to Next.js layout.tsx
// It wraps all screens in the app
export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
