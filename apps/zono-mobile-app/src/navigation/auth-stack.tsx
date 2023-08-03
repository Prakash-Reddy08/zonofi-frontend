import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStackParamList } from './stack-param-list';
import React from 'react';
import { LoginScreen, OtpVerifyScreen } from '../screens';

const Stack = createNativeStackNavigator<AuthStackParamList>();
type AuthStackProps = {};

export const AuthStack: React.FC<AuthStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="LoginScreen" component={LoginScreen} />
      <Stack.Screen name="OtpScreen" component={OtpVerifyScreen} />
    </Stack.Navigator>
  );
};
