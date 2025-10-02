import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

// LEARNING NOTE: This is just like React useState!
// The difference is we use React Native components instead of HTML:
// - <View> instead of <div>
// - <Text> instead of <p> or <span>
// - <TouchableOpacity> instead of <button>

export default function CounterScreen() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      {/* In React Native, all text MUST be inside <Text> components */}
      <Text style={styles.title}>Counter</Text>
      <Text style={styles.description}>Tap the buttons to change the count</Text>

      <View style={styles.counterContainer}>
        <Text style={styles.counterText}>{count}</Text>
      </View>

      <View style={styles.buttonRow}>
        {/* TouchableOpacity is like a button that fades when pressed */}
        <TouchableOpacity
          style={[styles.button, styles.decrementButton]}
          onPress={() => setCount(count - 1)}
        >
          <Text style={styles.buttonText}>-</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.resetButton]}
          onPress={() => setCount(0)}
        >
          <Text style={styles.buttonText}>Reset</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.incrementButton]}
          onPress={() => setCount(count + 1)}
        >
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// LEARNING NOTE: StyleSheet.create() is like CSS-in-JS
// - No className, instead use the style prop
// - Uses camelCase instead of kebab-case (backgroundColor, not background-color)
// - Everything is flexbox by default!
// - Numbers are in dp (density-independent pixels), no need for 'px'
const styles = StyleSheet.create({
  container: {
    flex: 1, // Takes full screen (like height: 100vh)
    backgroundColor: '#fff',
    alignItems: 'center', // Centers horizontally (flexbox)
    justifyContent: 'center', // Centers vertically (flexbox)
    padding: 20,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  description: {
    fontSize: 17,
    color: '#8E8E93',
    marginBottom: 40,
    textAlign: 'center',
  },
  counterContainer: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#F2F2F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  counterText: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  buttonRow: {
    flexDirection: 'row', // Arrange children horizontally (default is vertical)
    gap: 12,
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    minWidth: 80,
    alignItems: 'center',
  },
  decrementButton: {
    backgroundColor: '#FF3B30', // iOS red
  },
  resetButton: {
    backgroundColor: '#8E8E93', // iOS gray
  },
  incrementButton: {
    backgroundColor: '#34C759', // iOS green
  },
  buttonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },
});
