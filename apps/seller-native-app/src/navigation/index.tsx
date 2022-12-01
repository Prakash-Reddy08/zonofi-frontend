import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar, Text } from 'react-native';
import {
  navigationRef,
  SELLER_NATIVE_APP_ROUTES,
} from '@zonofi/zono-money-helpers';
import { AuthStack } from './auth-stack';
import { HomeStack } from './home-stack';
import { ChannelsStack } from './channels-stack';
import { CustomerStack } from './customer-stack';
import { BottomNavigationStack } from './bottom-navigation-stack';
import { PaymentStack } from './payment-stack';
import { useAppSelector, usePubNubService } from '@zonofi/seller-utilities';
import {
  getWorkspace,
  Workspace,
  getFCMToken,
  getIsAuthenticated,
  getWorkspaceId,
  storeFCMToken,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { OnboardingStack } from './onboarding-stack';
import { ChatsStack } from './chats-stack';
import { useDispatch } from 'react-redux';
import RNBootSplash from 'react-native-bootsplash';
import messaging from '@react-native-firebase/messaging';
import { RecordPaymentStack } from './record-payment-stack';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { KycStack } from './kyc-stack';

const Stack = createNativeStackNavigator();

export const RootNavigator = () => {
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const workspaceDetails = useAppSelector(getWorkspace);

  const { connectPubnubToFCM } = usePubNubService();
  const fcmToken = useAppSelector(getFCMToken);
  const dispatch = useDispatch();

  const initializeFCM = async () => {
    await messaging().registerDeviceForRemoteMessages();

    const token = await messaging().getToken();

    if (fcmToken !== token) {
      dispatch(storeFCMToken(token));
    }
    connectPubnubToFCM(token);
  };

  React.useEffect(() => {
    initializeFCM();
  }, [fcmToken]);

  return (
    <NavigationContainer
      ref={navigationRef}
      fallback={<Text>Loading ...</Text>}
      onReady={() => RNBootSplash.hide({ fade: true })}
    >
      <BottomSheetModalProvider>
        <StatusBar
          backgroundColor={'transparent'}
          translucent={true}
          animated={true}
        />
        <Stack.Navigator>
          {!isAuthenticated
            ? AuthNavigator()
            : !_.isEmpty(workspaceDetails) &&
              !_.isEmpty(workspaceDetails.principal)
            ? AppNavigator()
            : OnboardingNavigator(workspaceDetails)}
        </Stack.Navigator>
      </BottomSheetModalProvider>
    </NavigationContainer>
  );
};

const AuthNavigator = () => {
  return (
    <Stack.Screen
      name={SELLER_NATIVE_APP_ROUTES.AUTHSTACK}
      component={AuthStack}
      options={{ headerShown: false }}
    />
  );
};

const OnboardingNavigator = (workspaceDetails: Workspace) => {
  return (
    <>
      {_.isEmpty(workspaceDetails) ? (
        <Stack.Screen
          name={SELLER_NATIVE_APP_ROUTES.ONBOARDINGSTACK}
          component={OnboardingStack}
          options={{ headerShown: false }}
        />
      ) : (
        <Stack.Screen
          name={SELLER_NATIVE_APP_ROUTES.KYCSTACK}
          component={KycStack}
          options={{ headerShown: false }}
        />
      )}
    </>
  );
};

const AppNavigator = () => {
  return (
    <>
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.BOTTOMNAVIGATIONSTACK}
        component={BottomNavigationStack}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.HOMESTACK}
        component={HomeStack}
        options={{
          headerShown: false,
          statusBarTranslucent: true,
        }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.CUSTOMERSTACK}
        component={CustomerStack}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.CHANNELSSTACK}
        component={ChannelsStack}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.CHATS_STACK}
        component={ChatsStack}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.PAYMENTSTACK}
        component={PaymentStack}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.RECORD_PAYMENT_STACK}
        component={RecordPaymentStack}
        options={{ headerShown: false }}
      />
    </>
  );
};

export * from './stack-param-list';
