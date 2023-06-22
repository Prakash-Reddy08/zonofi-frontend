import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { CommerceWebApp } from '../../screens';
import {
  ConfigSettingsHeader,
  SalesSettingsHeader,
} from '@zonofi/seller-components';

const SalesSettingsStack = createStackNavigator();

const configSettingsStack = createStackNavigator();
const ConfigStackScreen = () => {
  return (
    <configSettingsStack.Navigator
      initialRouteName="workspace"
      screenOptions={{
        title: 'ConfigSettings',
        header: () => <ConfigSettingsHeader />,
      }}
    >
      <configSettingsStack.Screen name="workspace" component={CommerceWebApp} />
      <configSettingsStack.Screen name="divisions" component={CommerceWebApp} />
      <configSettingsStack.Screen
        name="customersGroups"
        component={CommerceWebApp}
      />
      <configSettingsStack.Screen name="customers" component={CommerceWebApp} />
    </configSettingsStack.Navigator>
  );
};

const SalesSettingsNavigator = () => {
  return (
    <SalesSettingsStack.Navigator>
      <SalesSettingsStack.Screen
        name="cfa"
        component={CommerceWebApp}
        initialParams={{ salesPage: true }}
        options={{ header: () => <SalesSettingsHeader /> }}
      />
      <SalesSettingsStack.Screen
        name="division"
        component={CommerceWebApp}
        initialParams={{ salesPage: true }}
        options={{ header: () => <SalesSettingsHeader /> }}
      />
      <SalesSettingsStack.Screen
        name="configSettings"
        component={ConfigStackScreen}
        options={{ headerShown: false }}
      />
    </SalesSettingsStack.Navigator>
  );
};

export default SalesSettingsNavigator;
