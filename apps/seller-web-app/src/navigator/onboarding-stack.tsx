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
        // initialParams={{ inviteId: '0811605a-b595-4df5-b925-9f4829c4b60e' }}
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
