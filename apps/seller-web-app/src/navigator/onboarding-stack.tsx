import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from './stack-param-list';
import React from 'react';
import {
  InviteLoadingScreen,
  LoginScreen,
  OtpScreen,
  FirmDetailsScreen,
} from '../screens';

const Stack = createNativeStackNavigator<OnboardingStackParamList>();
type OnboardingStackProps = {};

export const OnboardingStack: React.FC<OnboardingStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="invite"
        component={InviteLoadingScreen}
        options={{ headerShown: false }}
        initialParams={{ inviteId: '4fde928a-4eeb-4d0d-b79b-5c1590f7fabd' }}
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
        name="firmDetails"
        component={FirmDetailsScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
