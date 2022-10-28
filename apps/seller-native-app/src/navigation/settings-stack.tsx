import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SettingsHeader } from '@zonofi/seller-settings-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import React from 'react';
import { LogoutScreen } from '../screens';
import { SettingsStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<SettingsStackParamList>();
type SettingsStackProps = {};

export const SettingsStack: React.FC<SettingsStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.LOGOUT_SCREEN}
        component={LogoutScreen}
        options={{
          header: ({ navigation }) => {
            return <SettingsHeader />;
          },
        }}
      />
    </Stack.Navigator>
  );
};
