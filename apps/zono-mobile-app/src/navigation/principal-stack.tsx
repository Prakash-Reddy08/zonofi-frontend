import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PrincipalStackParamList } from './stack-param-list';
import React from 'react';
import { PrincipalSelectionScreen, NotificationEnableScreen } from '../screens';
import { ZONOAPPROUTES } from '@zonofi/zono-app';

const Stack = createNativeStackNavigator<PrincipalStackParamList>();
type PrincipalStackProps = {};

export const PrincipalStack: React.FC<PrincipalStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ZONOAPPROUTES.NOTIFICATION_ENABLE_SCREEN}
        component={NotificationEnableScreen}
        options={{ headerShown: false, gestureEnabled: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.PRINCIPAL_SELECTION_SCREEN}
        component={PrincipalSelectionScreen}
        options={{ headerShown: false, gestureEnabled: false }}
      />
    </Stack.Navigator>
  );
};
