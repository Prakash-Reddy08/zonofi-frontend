import React from 'react';
import {
  createNavigationContainerRef,
  NavigationContainer,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { AuthStack } from './auth-stack';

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
        name={'AuthStack'}
        component={AuthStack}
        options={{ headerShown: false }}
      />
    </>
  );
};
