import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { ROUTES } from '@zonofi/helpers';
import { AuthStack } from './auth-stack';
import { SplashScreen } from '../screens';
import { HomeStack } from './home-stack';
import { sliceCacheKeys, userApi } from '@zonofi/store';

const Stack = createNativeStackNavigator();

export const AppNavigator = () => {
  return (
    <NavigationContainer fallback={<Text>Loading ...</Text>}>
      <Stack.Navigator>
        {AuthNavigator()}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const AuthNavigator = () => {
  const userData = userApi.endpoints.createUser.useMutation({
    fixedCacheKey: sliceCacheKeys.USER_AUTH,
  });
  return userData[1].data && userData[1].data.token ? (
    <Stack.Screen
      name={ROUTES.AUTHSTACK}
      component={AuthStack}
      options={{ headerShown: false }}
    />
  ) : (
    AuthNavigator()
  );
};
