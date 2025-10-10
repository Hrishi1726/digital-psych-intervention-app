// This file is for defining the types for your navigation stack.
// By declaring it globally, you won't have to import it in every file.

declare global {
  namespace ReactNavigation {
    interface RootStackParamList {
      // Add your screen names and their parameters here
      // Example: Home screen doesn't take any parameters
      Home: undefined;
      // Example: Profile screen takes a 'userId'
      Profile: { userId: string };
      Login: undefined;
      SignUp: undefined;
      Dashboard: undefined;
      Assessment: { assessmentId: string };
      Intervention: { interventionId: string; title: string };
    }
  }
}

// The empty export is needed to make this file a module.
export {};