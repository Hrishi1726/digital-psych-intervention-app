import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import { RootStackParamList } from '../types';

// Import your screens
// Assuming they are exported as default from their respective index.tsx files
import OnboardingScreen from '../screens/Onboarding';
import HomeScreen from '../screens/Home';
import AIFirstAidScreen from '../screens/AIFirstAid';
import BookingScreen from '../screens/Booking';
import ResourcesScreen from '../screens/Resources';
import PeerSupportScreen from '../screens/PeerSupport';
import AdminDashboardScreen from '../screens/AdminDashboard';

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Onboarding">
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="AIFirstAid" component={AIFirstAidScreen} />
        <Stack.Screen name="Booking" component={BookingScreen} />
        <Stack.Screen name="Resources" component={ResourcesScreen} />
        <Stack.Screen name="PeerSupport" component={PeerSupportScreen} />
        <Stack.Screen name="AdminDashboard" component={AdminDashboardScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;