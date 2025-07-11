import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStackParamList, ErrorBoundary } from '@zonofi/zono-app';
import React from 'react';
import {
  LoginScreen,
  OnboardingScreen,
  OtpVerifyScreen,
  PrincipleInviteScreen,
} from '../screens';
import { ZONOAPPROUTES } from '@zonofi/zono-app';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export const AuthStack: React.FC = () => {
  return (
    <ErrorBoundary>
      <Stack.Navigator
        screenOptions={{ headerShown: false, gestureEnabled: false }}
      >
        <Stack.Screen
          name={ZONOAPPROUTES.ONBOARDING_SCREEN}
          component={OnboardingScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.LOGIN_SCREEN}
          component={LoginScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.OTP_SCREEN}
          component={OtpVerifyScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.PRINCIPLE_INVITE_SCREEN}
          component={PrincipleInviteScreen}
        />
      </Stack.Navigator>
    </ErrorBoundary>
  );
};
