import { View, Text, StyleSheet } from 'react-native';

export default function Magic8BallScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Magic 8-Ball - Coming Soon</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 20,
    color: '#8E8E93',
  },
});
