import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { AuthStack } from './auth-stack';
import { BottomNavigationStack } from './bottom-navigation-stack';
import { PrincipalSideBarStack } from './principal-sidebar-stack';
import { Text } from 'react-native';
import { QuickLinksStack } from './quick-links-stack';
import { ZONOAPPROUTES } from '@zonofi/zono-app';
import { CartStack } from './cart-stack';
import { OrderStack } from './order-stack';
import { ReturnStack } from './returns-stack';
import { getIsAuthenticated, useAppSelector } from '@zonofi/seller-rtk-store';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { PrincipalStack } from './principal-stack';

const Stack = createNativeStackNavigator();

export const AuthNavigator = () => {
  return (
    <Stack.Screen
      name={ZONOAPPROUTES.AUTH_STACK}
      component={AuthStack}
      options={{ headerShown: false }}
    />
  );
};

export const AppNavigator = () => {
  return (
    <Stack.Group>
      <Stack.Screen
        name={ZONOAPPROUTES.PRINCIPAL_STACK}
        component={PrincipalStack}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK}
        component={BottomNavigationStack}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.QUICK_LINKS_STACK}
        component={QuickLinksStack}
        options={{ headerShown: false }}
      />

      {/* <Stack.Screen
        name={ZONOAPPROUTES.PRINCIPAL_SIDEBAR_STACK}
        component={PrincipalSideBarStack}
        options={{ headerShown: false }}
      /> */}
      <Stack.Screen
        name={ZONOAPPROUTES.CART_STACK}
        component={CartStack}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.ORDER_STACK}
        component={OrderStack}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.RETURNS_STACK}
        component={ReturnStack}
        options={{ headerShown: false }}
      />
    </Stack.Group>
  );
};
export const RootNavigator = () => {
  const isAuthenticated = useAppSelector(getIsAuthenticated);

  return (
    <NavigationContainer
      // ref={navigationRef}
      fallback={<Text>Loading ...</Text>}
    >
      <BottomSheetModalProvider>
        <Stack.Navigator>
          {
            // AppNavigator()
            isAuthenticated ? AppNavigator() : AuthNavigator()
          }
        </Stack.Navigator>
      </BottomSheetModalProvider>
    </NavigationContainer>
  );
};

export * from './stack-param-list';
