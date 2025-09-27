import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const AdminDashboard: React.FC = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Admin Dashboard</Text>
            <Text>Welcome to the admin dashboard. Here you can view analytics and insights.</Text>
            {/* Additional admin features will be implemented here */}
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

export default AdminDashboard;