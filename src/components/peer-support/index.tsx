import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const PeerSupport: React.FC = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Peer Support Platform</Text>
            <Text>Welcome to the Peer Support Platform. Here you can engage in moderated discussions with peers.</Text>
            {/* Additional components and functionalities will be added here */}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
});

export default PeerSupport;