import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

// Note: As per project convention, we should import from Layout here
// As of now directly referencing the Features folder intentionally
import { SettingsPayments } from '../../screens';

const PaymentSettings = createStackNavigator();

export const PaymentSettingsNavigator = () => {
  return (
    <>
      <PaymentSettings.Navigator
        initialRouteName="settings"
        screenOptions={{
          headerShown: false,
        }}
      >
        <PaymentSettings.Screen name="payments" component={SettingsPayments} />
      </PaymentSettings.Navigator>
    </>
  );
};
