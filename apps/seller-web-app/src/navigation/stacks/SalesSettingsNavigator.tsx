import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { Fulfillment } from '../../screens';
import { SalesSettingsHeader } from '@zonofi/seller-components';

const SalesSettings = createStackNavigator();

const SalesSettingsNavigator = () => {
  return (
    <SalesSettings.Navigator>
      <SalesSettings.Screen
        name="cfa"
        component={Fulfillment}
        initialParams={{ salesPage: true }}
        options={{ header: () => <SalesSettingsHeader /> }}
      />
    </SalesSettings.Navigator>
  );
};

export default SalesSettingsNavigator;
