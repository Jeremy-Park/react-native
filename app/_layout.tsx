import { Stack } from 'expo-router';

// This is the root layout - similar to Next.js layout.tsx
// It wraps all screens in the app
// Stack navigation allows pushing/popping screens (like browser history)
export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="projects/counter" options={{ title: 'Counter' }} />
      <Stack.Screen name="projects/colors" options={{ title: 'Random Colors' }} />
      <Stack.Screen name="projects/notes" options={{ title: 'Notes' }} />
      <Stack.Screen name="projects/dice" options={{ title: 'Dice Roller' }} />
      <Stack.Screen name="projects/magic8ball" options={{ title: 'Magic 8-Ball' }} />
      <Stack.Screen name="projects/flashlight" options={{ title: 'Flashlight' }} />
      <Stack.Screen name="projects/timer" options={{ title: 'Timer' }} />
    </Stack>
  );
}
