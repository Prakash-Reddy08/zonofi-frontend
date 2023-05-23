import React from 'react';
import {
  AddMobileScreen,
  FirmDetailsScreen,
  InviteLoadingScreen,
  LoginScreen,
  OtpScreen,
  WorkspaceSuccessScreen,
} from '../../screens';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

export const OnboardingNavigator: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="onboarding"
        component={InviteLoadingScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="otp"
        component={OtpScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="addMobile"
        component={AddMobileScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="firmDetails"
        component={FirmDetailsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="workspaceSuccess"
        component={WorkspaceSuccessScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
