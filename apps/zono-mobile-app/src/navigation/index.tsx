// External Imports
import React, { useEffect } from 'react';
import { Linking } from 'react-native';
import PubNub from 'pubnub';
import {
  BottomSheetModal,
  BottomSheetModalProvider,
} from '@gorhom/bottom-sheet';
import moment from 'moment-timezone';
import { PubNubProvider } from 'pubnub-react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// App-Specific Imports
import { AuthStack } from './auth-stack';
import { QuickLinksStack } from './quick-links-stack';
import { CartStack } from './cart-stack';
import { OrderStack } from './order-stack';
import { AccountStack } from './account-stack';
import { SideDrawerStack } from './side-drawer-stack';
import { ThreadsStack } from './threads-stack';
import { CustomerStack } from './customer-stack';
import { SellerActionStack } from './seller-action-stack';
import { BuyerToSellerStack } from './buyer-to-seller-stack';
import { NotificationEnableScreen, SplashScreen } from '../screens';

// Components and Utilities
import {
  ConnectivityComponent,
  LanguageProvider,
  RootStackParamList,
  SharedIntentModal,
  Text,
  ZONOAPPROUTES,
  extractIdsFromUrl,
  navigationRef,
  useNotificationServices,
  useShareIntent,
  ErrorBoundary,
  FallbackWithoutNavigation,
} from '@zonofi/zono-app';

// Redux and State Management
import {
  dispatch,
  getIsAuthenticated,
  getUserId,
  getWorkspaceId,
  getWorkspaceTimezone,
  updateChannelMemberInvite,
  useAppSelector,
  useLazyGetUserChannelGroupsQuery,
} from '@zonofi/seller-rtk-store';

// NewRelic and Common Utility
import NewRelic from 'newrelic-react-native-agent';
import { getConfigValue } from '@zonofi/common';
import { isNull } from 'lodash';
import { CampaignStack } from './campaign-stack';
import { SalesStack } from './sales-stack';
import Bugsnag from '@bugsnag/react-native';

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
        name={ZONOAPPROUTES.NOTIFICATION_ENABLE_SCREEN}
        component={NotificationEnableScreen}
      />
      <RootStack.Screen
        name={ZONOAPPROUTES.SIDE_DRAWER_STACK}
        component={SideDrawerStack}
      />
      <RootStack.Screen
        name={ZONOAPPROUTES.QUICK_LINKS_STACK}
        component={QuickLinksStack}
      />
      <RootStack.Screen
        name={ZONOAPPROUTES.CUSTOMER_STACK}
        component={CustomerStack}
      />
      <RootStack.Screen name={ZONOAPPROUTES.CART_STACK} component={CartStack} />
      <RootStack.Screen
        name={ZONOAPPROUTES.ORDER_STACK}
        component={OrderStack}
      />
      <RootStack.Screen
        name={ZONOAPPROUTES.ACCOUNT_STACK}
        component={AccountStack}
      />
      <RootStack.Screen
        name={ZONOAPPROUTES.THREADS_STACK}
        component={ThreadsStack}
      />
      <RootStack.Screen
        name={ZONOAPPROUTES.SELLER_ACTION_STACK}
        component={SellerActionStack}
      />
      <RootStack.Screen
        name={ZONOAPPROUTES.BUYER_TO_SELLER_STACK}
        component={BuyerToSellerStack}
      />
      <RootStack.Screen
        name={ZONOAPPROUTES.CAMPAIGN_STACK}
        component={CampaignStack}
      />
      <RootStack.Screen
        name={ZONOAPPROUTES.SALES_STACK}
        component={SalesStack}
      />
    </RootStack.Group>
  );
};

export const RootNavigator = () => {
  const linking = {
    prefixes: [getConfigValue('DEEP_LINK'), getConfigValue('APP_ENDPOINT')],
  };
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const userId = useAppSelector(getUserId);
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceTimezone = useAppSelector(getWorkspaceTimezone);
  const shareFileRef = React.useRef<BottomSheetModal>(null);
  const showShareFileModal = () => {
    shareFileRef.current?.present();
  };
  const [getUserChannelGroups] = useLazyGetUserChannelGroupsQuery();

  useEffect(() => {
    if (workspaceTimezone) {
      moment.tz.setDefault(workspaceTimezone);
    }
  }, [workspaceTimezone]);

  useEffect(() => {
    if (isAuthenticated)
      getUserChannelGroups({ sellerWorkspaceId: workspaceId });
  }, [workspaceId, isAuthenticated]);

  const pubnub = new PubNub({
    publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
    subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
    secretKey: getConfigValue('PUBNUB_SECRET_KEY'),
    userId: userId || 'unknown-mobile-user',
    suppressLeaveEvents: true,
  });
  const isBugsnagStarted = Bugsnag.isStarted();
  const isNewrelicStarted = NewRelic.isAgentStarted();

  React.useEffect(() => {
    if (userId) {
      pubnub.setUUID(userId);
      if (isNewrelicStarted) NewRelic.setUserId(userId);
      if (isBugsnagStarted) Bugsnag.setUser(userId);
    }
  }, [userId, isNewrelicStarted, isBugsnagStarted]);

  const { onMessagingInitialNotification } = useNotificationServices();

  useShareIntent({ onUpdateIntent: showShareFileModal });

  useEffect(() => {
    const getUrl = async () => {
      try {
        const initialUrl = await Linking.getInitialURL();
        if (initialUrl && initialUrl.includes('channels')) {
          const ids = extractIdsFromUrl(initialUrl);
          if (!isNull(ids)) dispatch(updateChannelMemberInvite(ids));
        }
      } catch (error) {
        console.error('Error retrieving initial URL:-=-=->', error);
      }
    };

    getUrl();
    onMessagingInitialNotification();
  }, []);

  return (
    <ErrorBoundary FallbackComponent={FallbackWithoutNavigation}>
      <NavigationContainer
        ref={navigationRef}
        fallback={<Text>Loading ...</Text>}
        linking={linking}
        onReady={onMessagingInitialNotification}
        onStateChange={(state) => {
          if (isNewrelicStarted) NewRelic.onStateChange(state);
        }}
        navigationInChildEnabled
      >
        <PubNubProvider client={pubnub}>
          <BottomSheetModalProvider>
            <ErrorBoundary>
              <LanguageProvider>
                <RootStack.Navigator>
                  <RootStack.Group
                    screenOptions={{
                      presentation: 'modal',
                      headerShown: false,
                    }}
                  >
                    <RootStack.Screen
                      name={ZONOAPPROUTES.SPLASH_SCREEN}
                      component={SplashScreen}
                    />
                  </RootStack.Group>
                  {isAuthenticated ? AppNavigator() : AuthNavigator()}
                </RootStack.Navigator>
              </LanguageProvider>
            </ErrorBoundary>
            <ConnectivityComponent />
            <SharedIntentModal ref={shareFileRef} />
          </BottomSheetModalProvider>
        </PubNubProvider>
      </NavigationContainer>
    </ErrorBoundary>
  );
};
