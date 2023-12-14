import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { AuthStack } from './auth-stack';
import { BottomNavigationStack } from './bottom-navigation-stack';
import { Text } from 'react-native';
import { QuickLinksStack } from './quick-links-stack';
import {
  ZONOAPPROUTES,
  navigationRef,
  useNotificationServices,
} from '@zonofi/zono-app';
import { CartStack } from './cart-stack';
import { OrderStack } from './order-stack';
import { ReturnStack } from './returns-stack';
import { AccountStack } from './account-stack';
import { getIsAuthenticated, useAppSelector } from '@zonofi/seller-rtk-store';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { PrincipalStack } from './principal-stack';
import { SplashScreen } from '../app/SplashScreen';
import { RootStackParamList } from './stack-param-list';
import React from 'react';

const RootStack = createNativeStackNavigator<RootStackParamList>();

export const AuthNavigator = () => {
  return (
    <RootStack.Screen
      options={{ headerShown: false }}
      name={ZONOAPPROUTES.AUTH_STACK}
      component={AuthStack}
    />
  );
};

export const AppNavigator = () => {
  return (
    <RootStack.Group screenOptions={{ headerShown: false }}>
      <RootStack.Screen
        name={ZONOAPPROUTES.PRINCIPAL_STACK}
        component={PrincipalStack}
      />
      <RootStack.Screen
        name={ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK}
        component={BottomNavigationStack}
      />
      <RootStack.Screen
        name={ZONOAPPROUTES.QUICK_LINKS_STACK}
        component={QuickLinksStack}
      />
      <RootStack.Screen name={ZONOAPPROUTES.CART_STACK} component={CartStack} />
      <RootStack.Screen
        name={ZONOAPPROUTES.ORDER_STACK}
        component={OrderStack}
      />
      <RootStack.Screen
        name={ZONOAPPROUTES.RETURNS_STACK}
        component={ReturnStack}
      />
      <RootStack.Screen
        name={ZONOAPPROUTES.ACCOUNT_STACK}
        component={AccountStack}
      />
    </RootStack.Group>
  );
};

export const RootNavigator = () => {
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const {
    onMessagingInitialNotification,
    foregroundEventListener,
    onAppBootstrap,
    onAppOpenedInitialiNotification,
    onNotificationListener,
  } = useNotificationServices();

  React.useEffect(() => {
    onAppBootstrap();
    onAppOpenedInitialiNotification();
    const unsubforegroundEventListener = foregroundEventListener();
    const unsubNotificationListener = onNotificationListener();

    return () => {
      unsubforegroundEventListener();
      unsubNotificationListener();
    };
  }, []);

  return (
    <NavigationContainer
      ref={navigationRef}
      fallback={<Text>Loading ...</Text>}
      onReady={onMessagingInitialNotification}
    >
      <BottomSheetModalProvider>
        <RootStack.Navigator>
          <RootStack.Group
            screenOptions={{ presentation: 'modal', headerShown: false }}
          >
            <RootStack.Screen
              name={ZONOAPPROUTES.SPLASH_SCREEN}
              component={SplashScreen}
            />
          </RootStack.Group>
          {isAuthenticated ? AppNavigator() : AuthNavigator()}
        </RootStack.Navigator>
      </BottomSheetModalProvider>
    </NavigationContainer>
  );
};

export * from './stack-param-list';
