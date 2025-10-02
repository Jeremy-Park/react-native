import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// LEARNING NOTE: This demonstrates how to navigate between screens
// useRouter() is similar to Next.js useRouter() hook
// router.push() navigates to a new screen (like clicking a link)

// Define all our mini-app projects
const projects = [
  {
    id: 'counter',
    title: 'Counter',
    description: 'Learn React Native basics with state',
    icon: 'add-circle-outline' as const,
    color: '#007AFF',
    route: '/projects/counter',
  },
  {
    id: 'colors',
    title: 'Random Colors',
    description: 'Generate random colors with tap gestures',
    icon: 'color-palette-outline' as const,
    color: '#FF9500',
    route: '/projects/colors',
  },
  {
    id: 'notes',
    title: 'Quick Notes',
    description: 'Simple note-taking with AsyncStorage',
    icon: 'document-text-outline' as const,
    color: '#FFCC00',
    route: '/projects/notes',
  },
  {
    id: 'dice',
    title: 'Dice Roller',
    description: 'Roll dice with shake gestures and animations',
    icon: 'dice-outline' as const,
    color: '#34C759',
    route: '/projects/dice',
  },
  {
    id: 'magic8ball',
    title: 'Magic 8-Ball',
    description: 'Shake for fortune telling',
    icon: 'help-circle-outline' as const,
    color: '#5856D6',
    route: '/projects/magic8ball',
  },
  {
    id: 'flashlight',
    title: 'Flashlight',
    description: 'Control your device flashlight',
    icon: 'flashlight-outline' as const,
    color: '#FF2D55',
    route: '/projects/flashlight',
  },
  {
    id: 'timer',
    title: 'Timer',
    description: 'Stopwatch and countdown timer',
    icon: 'timer-outline' as const,
    color: '#5AC8FA',
    route: '/projects/timer',
  },
];

export default function ProjectsScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Projects</Text>
        <Text style={styles.subtitle}>Tap a project to open it</Text>
      </View>

      <View style={styles.projectGrid}>
        {projects.map((project) => (
          <TouchableOpacity
            key={project.id}
            style={styles.projectCard}
            onPress={() => router.push(project.route)}
            activeOpacity={0.7}
          >
            <View style={[styles.iconContainer, { backgroundColor: project.color }]}>
              <Ionicons name={project.icon} size={32} color="#fff" />
            </View>
            <Text style={styles.projectTitle}>{project.title}</Text>
            <Text style={styles.projectDescription}>{project.description}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 20,
    paddingTop: 10,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 17,
    color: '#8E8E93',
  },
  projectGrid: {
    padding: 12,
    gap: 12,
  },
  projectCard: {
    backgroundColor: '#F2F2F7',
    borderRadius: 16,
    padding: 20,
    marginBottom: 4,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  projectTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 4,
  },
  projectDescription: {
    fontSize: 15,
    color: '#8E8E93',
    lineHeight: 20,
  },
});
