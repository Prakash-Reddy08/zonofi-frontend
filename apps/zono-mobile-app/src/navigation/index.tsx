import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { AuthStack } from './auth-stack';
import { BottomNavigationStack } from './bottom-navigation-stack';
import { PrincipalSideBarStack } from './principal-sidebar-stack';
// import { navigationRef } from '@zonofi/zono-money-helpers';
import { Text } from 'react-native';
import { QuickLinksStack } from './quick-links-stack';
import { ZONOAPPROUTES } from '@zonofi/zono-app';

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
    <>
      <Stack.Screen
        name={'PrincipalSideBarStack'}
        component={PrincipalSideBarStack}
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
    </>
  );
};
export const RootNavigator = () => {
  return (
    <NavigationContainer
      // ref={navigationRef}
      fallback={<Text>Loading ...</Text>}
    >
      <Stack.Navigator>{AppNavigator()}</Stack.Navigator>
    </NavigationContainer>
  );
};

export * from './stack-param-list';
