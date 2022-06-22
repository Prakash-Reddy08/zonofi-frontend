import React from 'react';
import {
  createNavigationContainerRef,
  NavigationContainer,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { AuthStack } from './auth-stack';
import { FIELD_COLLECTION_ROUTES } from '@zonofi/helpers';
import { BottomNavigationStack } from './bottom-navigation-stack';
import { CollectionStack } from './collection-stack';

const navigationRef = createNavigationContainerRef();
const Stack = createNativeStackNavigator();

export const RootNavigator = () => {
  return (
    <NavigationContainer
      ref={navigationRef}
      fallback={<Text>Loading ...</Text>}
    >
      <Stack.Navigator>{AuthNavigator()}</Stack.Navigator>
    </NavigationContainer>
  );
};

const AuthNavigator = () => {
  return (
    <>
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.BOTTOM_NAVIGATION_STACK}
        component={BottomNavigationStack}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.AUTHSTACK}
        component={AuthStack}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.COLLECTIONSTACK}
        component={CollectionStack}
        options={{ headerShown: false }}
      />
    </>
  );
};

export * from './stack-param-list';
