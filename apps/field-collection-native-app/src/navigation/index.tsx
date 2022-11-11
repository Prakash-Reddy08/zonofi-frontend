import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { AuthStack } from './auth-stack';
import {
  FIELD_COLLECTION_ROUTES,
  navigationRef,
} from '@zonofi/zono-money-helpers';
import { BottomNavigationStack } from './bottom-navigation-stack';
import { CollectionStack } from './collection-stack';
import { PaymentStack } from './payment-stack';
import {
  isFieldAgentAuthenticated,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { ConnectivityComponent } from '@zonofi/field-collection-design-system';

const Stack = createNativeStackNavigator();

export const RootNavigator = () => {
  const isAuthenticated = useAppSelector((state) =>
    isFieldAgentAuthenticated(state)
  );

  return (
    <NavigationContainer
      ref={navigationRef}
      fallback={<Text>Loading ...</Text>}
    >
      <Stack.Navigator>
        {isAuthenticated ? AppNavigator() : AuthNavigator()}
      </Stack.Navigator>
      <ConnectivityComponent />
    </NavigationContainer>
  );
};

const AuthNavigator = () => {
  return (
    <Stack.Screen
      name={FIELD_COLLECTION_ROUTES.AUTHSTACK}
      component={AuthStack}
      options={{ headerShown: false }}
    />
  );
};

const AppNavigator = () => {
  return (
    <>
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.BOTTOM_NAVIGATION_STACK}
        component={BottomNavigationStack}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.COLLECTIONSTACK}
        component={CollectionStack}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.PAYMENTSTACK}
        component={PaymentStack}
        options={{ headerShown: false }}
      />
    </>
  );
};

export * from './stack-param-list';
