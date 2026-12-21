import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.page}>
      <Text style={styles.caption}>Home screen</Text>
      <Link href="/about" style={{ color: "#ffd33d", padding: 16 }}>Go to About</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#25292e',
  },
  caption: { color: '#fff', fontSize: 20 },
});