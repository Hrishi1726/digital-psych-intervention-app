import React, { useCallback } from 'react';
import { Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';

// Define a type for our resource items for better code quality with TypeScript
type ResourceItem = {
  id: string;
  type: 'Article' | 'Video' | 'Audio Guide';
  title: string;
  description: string;
};

// Mock data to simulate fetching resources from an API
const mockResources: ResourceItem[] = [
  { id: '1', type: 'Article', title: 'Understanding Anxiety', description: 'Learn about the common symptoms and causes of anxiety.' },
  { id: '2', type: 'Audio Guide', title: '5-Minute Mindfulness Meditation', description: 'A short, guided session to help you find calm.' },
  { id: '3', type: 'Video', title: 'Cognitive Behavioral Therapy (CBT) Explained', description: 'An introductory video on what CBT is and how it works.' },
  { id: '4', type: 'Article', title: 'Tips for Better Sleep', description: 'Improve your sleep hygiene with these practical tips.' },
  { id: '5', type: 'Audio Guide', title: 'Deep Breathing Exercise', description: 'Follow along to reduce stress through deep breathing.' },
];

const Resources: React.FC = () => {
  // Memoize the renderItem function so it's not recreated on every render
  const renderItem = useCallback(({ item }: { item: ResourceItem }) => (
      <TouchableOpacity style={styles.card} onPress={() => alert(`Opening: ${item.title}`)}>
        <Text style={styles.cardType}>{item.type}</Text>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardDescription}>{item.description}</Text>
      </TouchableOpacity>
    ),
    [],);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Resource Hub</Text>
      <FlatList
        data={mockResources}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1c2a3a',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardType: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4a90e2',
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 6,
  },
  cardDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});

export default Resources;