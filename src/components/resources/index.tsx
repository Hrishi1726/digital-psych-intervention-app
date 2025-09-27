import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Resources: React.FC = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Psychoeducational Resource Hub</Text>
            <Text>Welcome to the resource hub. Here you can find videos, audio guides, and other educational materials to support your mental health journey.</Text>
            {/* Add components for displaying resources such as videos, audio, and guides */}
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

export default Resources;