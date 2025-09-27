import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const ResourcesScreen = () => {
    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Psychoeducational Resources</Text>
            <Text style={styles.description}>
                Explore a variety of resources including videos, audio guides, and articles to support your mental health journey.
            </Text>
            {/* Add resource items here */}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#f9f9f9',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    description: {
        fontSize: 16,
        marginBottom: 24,
    },
});

export default ResourcesScreen;