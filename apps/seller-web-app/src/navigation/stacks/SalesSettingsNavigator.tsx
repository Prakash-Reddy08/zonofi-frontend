import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { SalesSettings } from '../../screens';
import { ConfigSettingsHeader, SalesSettingsHeader } from '@zonofi/seller-components';

const SalesSettingsStack = createStackNavigator();

const configSettingsStack = createStackNavigator();
const ConfigStackScreen = () => {
  return (
    <configSettingsStack.Navigator
      initialRouteName="workspace"
      screenOptions={{
        title: 'ConfigSettings',
        header: () => <ConfigSettingsHeader /> , 
      }}
    >
      <configSettingsStack.Screen name="workspace" component={SalesSettings } />
      <configSettingsStack.Screen name="divisions" component={SalesSettings } />
      <configSettingsStack.Screen name="customersGroups" component={SalesSettings } />
      <configSettingsStack.Screen name="customers" component={SalesSettings } />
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
        component={ConfigStackScreen} 
        options={{ headerShown: false}}
      />
    </SalesSettingsStack.Navigator>

  );
};

export default SalesSettingsNavigator;
