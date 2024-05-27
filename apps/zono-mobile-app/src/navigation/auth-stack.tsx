import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStackParamList } from './stack-param-list';
import React from 'react';
import {
  AddAuthChannelScreen,
  CustomerMobileOnboardingScreen,
  LoginScreen,
  OnboardingScreen,
  OtpVerifyScreen,
  PrincipleInviteScreen,
} from '../screens';
import { ZONOAPPROUTES } from '@zonofi/zono-app';
import _ from 'lodash';

const Stack = createNativeStackNavigator<AuthStackParamList>();
type AuthStackProps = {};

export const AuthStack: React.FC<AuthStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ZONOAPPROUTES.LOGIN_SCREEN}
        component={LoginScreen}
        options={{ headerShown: false, gestureEnabled: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.OTP_SCREEN}
        component={OtpVerifyScreen}
        options={{ headerShown: false, gestureEnabled: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.CUSTOMER_MOBILE_ONBOARDING_SCREEN}
        component={CustomerMobileOnboardingScreen}
        options={{ headerShown: false, gestureEnabled: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.ADD_AUTH_CHANNEL_SCREEN}
        component={AddAuthChannelScreen}
        options={{ headerShown: false, gestureEnabled: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.ONBOARDING_SCREEN}
        component={OnboardingScreen}
        options={{ headerShown: false, gestureEnabled: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.PRINCIPLE_INVITE_SCREEN}
        component={PrincipleInviteScreen}
        options={{ headerShown: false, gestureEnabled: false }}
      />
    </Stack.Navigator>
  );
};
