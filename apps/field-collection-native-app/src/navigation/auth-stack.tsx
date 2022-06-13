import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { LoginScreen } from '../screens';
import { OtpScreen } from '../screens/otp-screen/OtpScreen';
import { AuthStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<AuthStackParamList>();
type AuthStackProps = {};

export const AuthStack: React.FC<AuthStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={'LoginScreen'}
        component={LoginScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name={'OtpScreen'}
        component={OtpScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
