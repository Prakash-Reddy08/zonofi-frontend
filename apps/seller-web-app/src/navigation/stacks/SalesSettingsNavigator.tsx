import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { SalesSettings } from '../../screens';
import { SalesSettingsHeader, ConfigSettingsHeader } from '@zonofi/seller-components';

const SalesSettingsStack = createStackNavigator();

const configSettingsStack = createStackNavigator();
const CustomerStackScreen = () => {
  return (
    <configSettingsStack.Navigator
      initialRouteName="order"
      screenOptions={{
        title: 'ConfigSettings',
        header: () => <ConfigSettingsHeader /> , 
      }}
    >
      <configSettingsStack.Screen name="order" component={SalesSettings } />
      <configSettingsStack.Screen name="catalogue" component={SalesSettings } />
      <configSettingsStack.Screen name="payment" component={SalesSettings } />
    </configSettingsStack.Navigator>
  );
}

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
      <SalesSettingsStack.Screen 
        name="configSettings" 
        component={CustomerStackScreen} 
        options={{ headerShown: false}}
      />
    </SalesSettingsStack.Navigator>
  );
};

export default SalesSettingsNavigator;
