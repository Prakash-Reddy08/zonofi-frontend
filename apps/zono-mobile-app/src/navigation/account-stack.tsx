import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AccountStackParamList, ErrorBoundary } from '@zonofi/zono-app';
import React from 'react';
import {
  AboutScreen,
  FirmDetailsScreen,
  NotificationSettingScreen,
  PersonalDetailsScreen,
} from '../screens';
import { ZONOAPPROUTES } from '@zonofi/zono-app';

const Stack = createNativeStackNavigator<AccountStackParamList>();
type AccountStackProps = {};

export const AccountStack: React.FC<AccountStackProps> = () => {
  return (
    <ErrorBoundary>
      <Stack.Navigator>
        <Stack.Screen
          name={ZONOAPPROUTES.PERSONAL_DETAILS_SCREEN}
          component={PersonalDetailsScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.FIRM_DETAILS_SCREEN}
          component={FirmDetailsScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.NOTIFICATION_SETTING_SCREEN}
          component={NotificationSettingScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.ABOUT_SCREEN}
          component={AboutScreen}
          options={{
            headerShown: false,
          }}
        />
      </Stack.Navigator>
    </ErrorBoundary>
  );
};
