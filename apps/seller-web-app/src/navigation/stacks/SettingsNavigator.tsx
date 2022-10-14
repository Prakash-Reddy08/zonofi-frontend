import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import { SettingsLayout } from '../../screens';
import PaymentSettingsLayout from '../../screens/Settings/PaymentSettingsLayout';

const settings = createStackNavigator();

export const SettingsNavigator = () => {
  return (
    <settings.Navigator
        initialRouteName="settings"
        screenOptions={{
          headerShown: false,
        }}
      >
         <settings.Screen name="settings" component={SettingsLayout} />
        <settings.Screen name="payment" component={PaymentSettingsLayout} />
      </settings.Navigator>
  );
};
