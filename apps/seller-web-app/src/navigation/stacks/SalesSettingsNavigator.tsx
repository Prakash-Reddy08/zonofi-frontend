import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { SalesSettings } from '../../screens';
import { SalesSettingsHeader } from '@zonofi/seller-components';

const SalesSettingsStack = createStackNavigator();

const SalesSettingsNavigator = () => {
  return (
    <SalesSettingsStack.Navigator>
      <SalesSettingsStack.Screen
        name="cfa"
        component={SalesSettings}
        initialParams={{ salesPage: true }}
        options={{ header: () => <SalesSettingsHeader /> }}
      />
      <SalesSettingsStack.Screen
        name="division"
        component={SalesSettings}
        initialParams={{ salesPage: true }}
        options={{ header: () => <SalesSettingsHeader /> }}
      />
    </SalesSettingsStack.Navigator>
  );
};

export default SalesSettingsNavigator;
