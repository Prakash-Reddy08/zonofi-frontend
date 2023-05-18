import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { OnboardingStack } from './onboarding-stack';

const Stack = createNativeStackNavigator();

export const RootNavigator: React.FC = () => {
  const config = {
    screens: {
      initialRouteName: 'OnboardingStack',
      OnboardingStack: {
        initialRouteName: 'Invite',
        screens: {
          Invite: 'invite/:inviteId',
          Login: 'login',
          Otp: 'otp',
          FirmDetails: 'firmDetails',
        },
      },
      AppStack: {
        initialRouteName: 'Home',
        screens: { Home: 'home' },
      },
    },
  };
  const linking = {
    prefixes: [],
    config,
  };

  return (
    <NavigationContainer
      // @ts-ignore
      linking={linking}
    >
      <Stack.Navigator>
        <Stack.Screen
          name="OnboardingStack"
          component={OnboardingStack}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export * from './stack-param-list';
