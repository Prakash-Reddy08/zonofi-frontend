import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { ROUTES } from '@zonofi/helpers';
import { AuthStack } from './auth-stack';
import { SplashScreen } from '../screens';
import { HomeStack } from './home-stack';

const Stack = createNativeStackNavigator();

export const AppNavigator = () => {
  return (
    <NavigationContainer fallback={<Text>Loading ...</Text>}>
      <Stack.Navigator>
        <Stack.Screen name={ROUTES.AUTHSTACK} component={AuthStack} options={{headerShown:false}}/>
        <Stack.Screen name={ROUTES.HOMESTACK} component={HomeStack} options={{headerShown:false}}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
};
