import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import PeerSupportItem from '../../components/peer-support';

const PeerSupportScreen = () => {
  const peerSupportData = [
    { id: '1', title: 'Support Group 1', description: 'A safe space for sharing experiences.' },
    { id: '2', title: 'Support Group 2', description: 'Discuss mental health topics with peers.' },
    { id: '3', title: 'Support Group 3', description: 'Connect with others facing similar challenges.' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Peer Support Platform</Text>
      <FlatList
        data={peerSupportData}
        renderItem={({ item }) => <PeerSupportItem title={item.title} description={item.description} />}
        keyExtractor={item => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});

export default PeerSupportScreen;