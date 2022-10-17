import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FIELD_COLLECTION_ROUTES } from '@zonofi/zono-money-helpers';
import React from 'react';
import { LoginScreen, OtpScreen } from '../screens';
import { AuthStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<AuthStackParamList>();
type AuthStackProps = {};

export const AuthStack: React.FC<AuthStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.LOGIN_SCREEN}
        component={LoginScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.OTP_SCREEN}
        component={OtpScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
