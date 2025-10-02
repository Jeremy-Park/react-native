import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>App preferences and information</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Ionicons name="phone-portrait-outline" size={24} color="#8E8E93" />
            <View style={styles.rowContent}>
              <Text style={styles.label}>App Name</Text>
              <Text style={styles.value}>React Native Playground</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Ionicons name="code-slash-outline" size={24} color="#8E8E93" />
            <View style={styles.rowContent}>
              <Text style={styles.label}>Version</Text>
              <Text style={styles.value}>1.0.0</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Ionicons name="build-outline" size={24} color="#8E8E93" />
            <View style={styles.rowContent}>
              <Text style={styles.label}>Built with</Text>
              <Text style={styles.value}>Expo & React Native</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Purpose</Text>
        <View style={styles.card}>
          <Text style={styles.description}>
            This app is a playground for learning React Native development. Each project
            demonstrates different React Native concepts and native device features.
          </Text>
        </View>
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
  section: {
    padding: 20,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#F2F2F7',
    borderRadius: 12,
    padding: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 16,
  },
  rowContent: {
    flex: 1,
  },
  label: {
    fontSize: 15,
    color: '#8E8E93',
    marginBottom: 2,
  },
  value: {
    fontSize: 17,
    fontWeight: '500',
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: '#3C3C43',
  },
});
