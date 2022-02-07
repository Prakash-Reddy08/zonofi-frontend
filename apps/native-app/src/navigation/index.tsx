import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { ROUTES } from '@zonofi/helpers';
import { AuthStack } from './auth-stack';
import { cacheKeys, userApi } from '@zonofi/store';
import { HomeStack } from './home-stack';

const Stack = createNativeStackNavigator();

export const RootNavigator = () => {
  const userData = userApi.endpoints.createUser.useMutation({
    fixedCacheKey: cacheKeys.USER_AUTH,
  });

  return (
    <NavigationContainer fallback={<Text>Loading ...</Text>}>
      <Stack.Navigator>
        {userData[1].data && userData[1].data.token
          ?  AppNavigator()
          : AuthNavigator()}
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
    </>
  );
};
