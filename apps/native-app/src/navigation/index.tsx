import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { ROUTES } from '@zonofi/helpers';
import { AuthStack } from './auth-stack';
import { getIsAuthenticated } from '@zonofi/store';
import { HomeStack } from './home-stack';
import { useSelector } from 'react-redux';
import { OnboardingStack } from './onboarding-stack';
import { ConnectingAccountScreen, InvoiceScreen } from '../screens';
import { VendorStack } from './vendor-stack';
import { ProfileStack } from './profile-stack';
import { BankAccountLinkageStack } from './back-account-linkage-stack';

const Stack = createNativeStackNavigator();

export const RootNavigator = () => {
  const isAuthenticated = useSelector((state) => getIsAuthenticated(state));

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
        name={ROUTES.VENDORSTACK}
        component={VendorStack}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ROUTES.ONBOARDINGSTACK}
        component={OnboardingStack}
        options={{ headerShown: false }}
      />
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
     {/* <Stack.Screen
        name={ROUTES.VENDORSTACK}
        component={VendorStack}
        options={{ headerShown: false }}
      /> */}
      <Stack.Screen
        name={ROUTES.CONNECTING_ACCOUNT_SCREEN}
        component={ConnectingAccountScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name={ROUTES.PROFILESTACK}
        component={ProfileStack}
        options={{ headerShown: false }}
      />


      {/* <Stack.Screen
        name={ROUTES.VENDORSTACK}
        component={VendorStack}
        options={{ headerShown: false }}
      /> */}

      <Stack.Screen
        name={ROUTES.BANKLINKAGESTACK}
        component={BankAccountLinkageStack}
        options={{ headerShown: false }}
      />
    </>
  );
};
