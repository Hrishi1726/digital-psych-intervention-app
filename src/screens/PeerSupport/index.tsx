import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const PeerSupportScreen = () => (
  <View style={styles.container}>
    <Text>Peer Support Screen</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});

export default PeerSupportScreen;