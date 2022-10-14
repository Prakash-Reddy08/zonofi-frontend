import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

// Note: As per project convention, we should import from Layout here
// As of now directly referencing the Features folder intentionally
import { PaymentSettings, SettingsLayout } from '../../screens';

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
        <settings.Screen name="payment" component={PaymentSettings} />
      </settings.Navigator>
  );
};
