import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PrincipalStackParamList } from './stack-param-list';
import React from 'react';
import { PrincipalSelectionScreen, NotificationEnableScreen } from '../screens';
import { InviteUserType, ZONOAPPROUTES } from '@zonofi/zono-app';
import { useGetLoggedInUserType } from '@zonofi/seller-rtk-store';

const Stack = createNativeStackNavigator<PrincipalStackParamList>();
type PrincipalStackProps = {};

export const PrincipalStack: React.FC<PrincipalStackProps> = () => {
  const loggedInUserType = useGetLoggedInUserType();
  const isSalesOrPricipal = loggedInUserType === InviteUserType.DISTRIBUTOR;

  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ZONOAPPROUTES.NOTIFICATION_ENABLE_SCREEN}
        component={NotificationEnableScreen}
        options={{ headerShown: false, gestureEnabled: false }}
      />
      {isSalesOrPricipal && (
        <Stack.Screen
          name={ZONOAPPROUTES.PRINCIPAL_SELECTION_SCREEN}
          component={PrincipalSelectionScreen}
          options={{ headerShown: false, gestureEnabled: false }}
        />
      )}
    </Stack.Navigator>
  );
};
