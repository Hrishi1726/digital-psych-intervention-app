import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../../types';

type OnboardingScreenProps = StackScreenProps<RootStackParamList, 'Onboarding'>;

const OnboardingScreen = ({ navigation }: OnboardingScreenProps) => (
  <View style={styles.container}>
    <Text>Onboarding Screen</Text>
    <Button title="Go to Home" onPress={() => navigation.replace('Home')} />
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});

export default OnboardingScreen;