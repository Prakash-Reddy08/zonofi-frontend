import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { AuthStack } from './auth-stack';
import { BottomNavigationStack } from './bottom-navigation-stack';
import { Alert, Linking, Text } from 'react-native';
import { QuickLinksStack } from './quick-links-stack';
import {
  AppName,
  InviteUserType,
  ZONOAPPROUTES,
  navigationRef,
} from '@zonofi/zono-app';
import { CartStack } from './cart-stack';
import { OrderStack } from './order-stack';
import { ReturnStack } from './returns-stack';
import { AccountStack } from './account-stack';
import {
  dispatch,
  getIsAuthenticated,
  getUserData,
  getWorkspace,
  store,
  updateMemberInvite,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { PrincipalStack } from './principal-stack';
import { SplashScreen } from '../app/SplashScreen';
import { RootStackParamList } from './stack-param-list';
import { HomeScreen as SalesRepPrincipalDetailsScreen } from '../screens';
import UltimateConfig from 'react-native-ultimate-config';
import { SideDrawerStack } from './side-drawer-stack';
import { ThreadsStack } from './threads-stack';
import PubNub from 'pubnub';
import { PubNubProvider } from 'pubnub-react';
import React, { useEffect } from 'react';
import moment from 'moment-timezone';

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

export const MainAppNavigator = () => {
  const isPharmConnect = UltimateConfig.APP === AppName.PHARMCONNECT;
  return (
    <RootStack.Group screenOptions={{ headerShown: false }}>
      <RootStack.Screen
        name={ZONOAPPROUTES.SIDE_DRAWER_STACK}
        component={SideDrawerStack}
      />
      <RootStack.Screen
        name={ZONOAPPROUTES.PRINCIPAL_STACK}
        component={PrincipalStack}
      />
      {isPharmConnect && (
        <RootStack.Screen
          name={ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK}
          component={BottomNavigationStack}
        />
      )}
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
      <RootStack.Screen
        name={ZONOAPPROUTES.THREADS_STACK}
        component={ThreadsStack}
      />
    </RootStack.Group>
  );
};

export const SalesAppNavigator = () => {
  return (
    <RootStack.Group screenOptions={{ headerShown: false }}>
      <RootStack.Screen
        name={ZONOAPPROUTES.SIDE_DRAWER_STACK}
        component={SideDrawerStack}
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
      <RootStack.Screen
        name={ZONOAPPROUTES.SALES_REP_PRINCIPAL_DETIALS_SCREEN}
        component={SalesRepPrincipalDetailsScreen}
      />
      <RootStack.Screen
        name={ZONOAPPROUTES.THREADS_STACK}
        component={ThreadsStack}
      />
    </RootStack.Group>
  );
};

export const AppNavigator = () => {
  const user = getUserData(store.getState());
  const isSalesRoleEnabled = user?.inviteUserType === InviteUserType.SALES;
  return isSalesRoleEnabled ? SalesAppNavigator() : MainAppNavigator();
};

export const RootNavigator = () => {
  const linking = {
    prefixes: [UltimateConfig.NX_APP_ENDPOINT],
  };
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const userId = useAppSelector(getUserData)?.id;

  const workspace = useAppSelector(getWorkspace);

  useEffect(() => {
    if (workspace?.timeZone) {
      moment.tz.setDefault(workspace.timeZone);
    }
  }, [workspace?.id]);

  const pubnub = new PubNub({
    publishKey: UltimateConfig.NX_PUBNUB_PUBLISH_KEY,
    subscribeKey: UltimateConfig.NX_PUBNUB_SUBSCRIBE_KEY,
    secretKey: UltimateConfig.NX_PUBNUB_SECRET_KEY,
    userId: userId || PubNub.generateUUID(),
  });

  React.useEffect(() => {
    if (userId) pubnub.setUUID(userId);
  }, [userId]);

  // const { onMessagingInitialNotification } = useNotificationServices();
  function extractIdsFromUrl(url: string) {
    let queryString = url.split('?')[1];
    if (!queryString) {
      return null;
    }

    let queryParams = {};
    queryString.split('&').forEach((param) => {
      let [key, value] = param.split('=');
      queryParams[key] = decodeURIComponent(value);
    });

    let channelId = queryParams['channelId'];
    let principalWorkspaceId = queryParams['principalWorkspaceId'];

    // Return an object containing extracted ids
    return {
      channelId: channelId,
      principalWorkspaceId: principalWorkspaceId,
    };
  }

  useEffect(() => {
    const getUrl = async () => {
      try {
        const initialUrl = await Linking.getInitialURL();
        if (initialUrl && initialUrl.includes('channels')) {
          console.log('initialUrl:-=-=->', initialUrl);

          let ids = extractIdsFromUrl(initialUrl);
          console.log('ids:-=-=->', ids);

          // Dispatch your action or handle the ids here
          dispatch(updateMemberInvite(ids));
        }
      } catch (error) {
        console.error('Error retrieving initial URL:-=-=->', error);
      }
    };

    getUrl();
  }, []);

  return (
    <NavigationContainer
      ref={navigationRef}
      fallback={<Text>Loading ...</Text>}
      linking={linking}
      // onReady={onMessagingInitialNotification}
    >
      <PubNubProvider client={pubnub}>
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
      </PubNubProvider>
    </NavigationContainer>
  );
};

export * from './stack-param-list';
