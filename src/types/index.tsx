/**
 * This file contains the type definitions for the React Navigation stack.
 * It defines the parameters for each screen in the RootStack.
 *
 * See https://reactnavigation.org/docs/typescript/
 */
export type RootStackParamList = {
  Onboarding: undefined;
  Home: undefined;
  AIFirstAid: undefined;
  Booking: { counselorId?: string }; // Example: pass a counselorId to the booking screen
  Resources: undefined;
  PeerSupport: undefined;
  AdminDashboard: undefined;
};