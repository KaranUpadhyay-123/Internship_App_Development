import { Feather } from '@expo/vector-icons';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function LearningScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Learning Hub</Text>
          <Feather name="book-open" size={22} />
        </View>

        {/* Cards */}
        <TouchableOpacity style={styles.card}>
          <Feather name="layers" size={20} />
          <Text style={styles.cardTitle}>Courses</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Feather name="edit" size={20} />
          <Text style={styles.cardTitle}>Practice</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Feather name="map" size={20} />
          <Text style={styles.cardTitle}>Roadmaps</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Feather name="bookmark" size={20} />
          <Text style={styles.cardTitle}>Saved Resources</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#F3F4F6',
    padding: 16,
    borderRadius: 14,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
});
