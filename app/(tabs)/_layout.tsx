import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// This creates the bottom tab navigation with 2 tabs:
// - Projects: A list of all mini-app projects
// - Settings: App settings and preferences
export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        // iOS-style tab bar colors
        tabBarActiveTintColor: '#007AFF', // iOS blue
        tabBarInactiveTintColor: '#8E8E93', // iOS gray
        tabBarStyle: {
          backgroundColor: '#F2F2F7', // iOS light background
        },
        headerStyle: {
          backgroundColor: '#F2F2F7',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Projects',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="grid-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
