import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const Onboarding = ({ navigation }) => {
    const handleGetStarted = () => {
        navigation.navigate('Home');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome to the Digital Psychological Intervention System</Text>
            <Text style={styles.description}>
                This app provides you with AI-guided support, booking systems, psychoeducational resources, and peer support.
            </Text>
            <Button title="Get Started" onPress={handleGetStarted} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
    },
    description: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 40,
    },
});

export default Onboarding;