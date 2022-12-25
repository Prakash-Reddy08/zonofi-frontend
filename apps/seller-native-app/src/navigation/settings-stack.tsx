import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  LoginOnBehalfHeader,
  SettingsHeader,
} from '@zonofi/seller-settings-stack';
import { Strings } from '@zonofi/shared';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import React from 'react';
import { LoginOnBehalfScreen, LogoutScreen } from '../screens';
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
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.LOGIN_ONBEHALF_SCREEN}
        component={LoginOnBehalfScreen}
        options={{
          header: ({ navigation }) => {
            return (
              <LoginOnBehalfHeader
                title={Strings.LOGIN_ONBEHALF}
                onBackPress={() => navigation.goBack()}
              />
            );
          },
        }}
      />
    </Stack.Navigator>
  );
};
