import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { ROUTES } from '@zonofi/helpers';
import { AuthStack } from './auth-stack';
import { getIsAuthenticated, store } from '@zonofi/store';
import { HomeStack } from './home-stack';
import { VendorStack } from './vendor-stack';

const Stack = createNativeStackNavigator();

export const RootNavigator = () => {
  const isAuthenticated = getIsAuthenticated(store.getState());

  return (
    <NavigationContainer fallback={<Text>Loading ...</Text>}>
      <Stack.Navigator>
        {isAuthenticated ? AppNavigator() : AuthNavigator()}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const AuthNavigator = () => {
  return (
    <>
      <Stack.Screen
        name={ROUTES.AUTHSTACK}
        component={AuthStack}
        options={{ headerShown: false }}
      />
    </>
  );
};

const AppNavigator = () => {
  return (
    <>
      <Stack.Screen
        name={ROUTES.HOMESTACK}
        component={HomeStack}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ROUTES.VENDORSTACK}
        component={VendorStack}
        options={{ headerShown: false }}
      />
    </>
  );
};
