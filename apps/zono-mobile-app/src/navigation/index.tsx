import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { AuthStack } from './auth-stack';
import { BottomNavigationStack } from './bottom-navigation-stack';
import { PrincipalSideBarStack } from './principal-sidebar-stack';
// import { navigationRef } from '@zonofi/zono-money-helpers';
import { Text } from 'react-native';
import { QuickLinksStack } from './quick-links-stack';

const Stack = createNativeStackNavigator();

export const AuthNavigator = () => {
  return (
    <Stack.Screen
      name={'AuthStack'}
      component={AuthStack}
      options={{ headerShown: false }}
    />
  );
};

export const AppNavigator = () => {
  return (
    <>
      <Stack.Screen
        name="BottomNavigationStack"
        component={BottomNavigationStack}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="PrincipalSideBarStack"
        component={PrincipalSideBarStack}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="QuickLinksStack"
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
