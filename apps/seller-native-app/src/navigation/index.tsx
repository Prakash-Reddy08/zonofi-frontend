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
import {
  onNotificationEvent,
  useAppSelector,
  usePubNubService,
} from '@zonofi/seller-utilities';
import {
  getIsAuthenticated,
  getKycStatus,
  getPrincipalInvite,
  getUserData,
  getNotificationData,
  getWorkspaces,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { OnboardingStack } from './onboarding-stack';
import { ChatsStack } from './chats-stack';
import RNBootSplash from 'react-native-bootsplash';
import { RecordPaymentStack } from './record-payment-stack';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { KycStack } from './kyc-stack';
import { KYCStatus, KYCStepStatus } from '@zonofi/shared';
import { TeamMemberStack } from './team-member-stack';
import { MicroAppStack } from './microapp-stack';
import { PrincipalStack } from './principal-stack';
import { FeedsScreen } from '../screens';
import { NotificationHeader } from '@zonofi/seller-home-stack';
import { SettingsStack } from './settings-stack';

const Stack = createNativeStackNavigator();

export const RootNavigator = () => {
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const allWorkspaces = useAppSelector(getWorkspaces);
  const principalPresent =
    allWorkspaces.filter((x) => x?.principal?.length > 0).length > 0;
  const kycStatus = useAppSelector(getKycStatus);
  const hasPrincipalInvite = !_.isEmpty(useAppSelector(getPrincipalInvite));
  const userDetails = useAppSelector(getUserData);
  const notificationData = useAppSelector(getNotificationData);
  const conditionForKyc =
    !principalPresent &&
    !hasPrincipalInvite &&
    kycStatus !== KYCStepStatus.APPROVED;
  const { connectPubNubToFCM } = usePubNubService();

  const AuthNavigator = () => {
    return (
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.AUTHSTACK}
        component={AuthStack}
        options={{ headerShown: false }}
      />
    );
  };

  const principalNavigator = () => {
    return _.isEmpty(allWorkspaces[0]?.id) ? (
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.ONBOARDINGSTACK}
        component={OnboardingStack}
        options={{ headerShown: false }}
      />
    ) : conditionForKyc ? (
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.KYCSTACK}
        component={KycStack}
        options={{ headerShown: false }}
      />
    ) : (
      AppNavigator()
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
        {kycStatus !== KYCStatus.APPROVED && (
          <Stack.Screen
            name={SELLER_NATIVE_APP_ROUTES.KYCSTACK}
            component={KycStack}
            options={{ headerShown: false }}
          />
        )}
        <Stack.Screen
          name={SELLER_NATIVE_APP_ROUTES.TEAM_MEMBER_STACK}
          component={TeamMemberStack}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={SELLER_NATIVE_APP_ROUTES.MICROAPP_STACK}
          component={MicroAppStack}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={SELLER_NATIVE_APP_ROUTES.PRINCIPAL_STACK}
          component={PrincipalStack}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={SELLER_NATIVE_APP_ROUTES.FEEDS_SCREEN}
          component={FeedsScreen}
          options={{
            header: ({ navigation }) => {
              return (
                <NotificationHeader
                  goBack={() =>
                    navigation.navigate(SELLER_NATIVE_APP_ROUTES.HOME_SCREEN)
                  }
                />
              );
            },
          }}
        />
        <Stack.Screen
          name={SELLER_NATIVE_APP_ROUTES.SETTINGSSTACK}
          component={SettingsStack}
          options={{
            headerShown: false,
          }}
        />
      </>
    );
  };

  React.useEffect(() => {
    connectPubNubToFCM();
  }, [userDetails]);

  React.useEffect(() => {
    if (navigationRef.isReady()) {
      if (!_.isUndefined(notificationData.notification)) {
        onNotificationEvent(
          notificationData?.notification?.data,
          notificationData.eventType
        );
      }
    }
  }, [notificationData]);

  return (
    <NavigationContainer
      ref={navigationRef}
      fallback={<Text>Loading ...</Text>}
      onReady={() => {
        RNBootSplash.hide({ fade: true });
      }}
    >
      <BottomSheetModalProvider>
        <StatusBar
          backgroundColor={'transparent'}
          translucent={true}
          animated={true}
        />
        <Stack.Navigator>
          {!isAuthenticated ? AuthNavigator() : principalNavigator()}
        </Stack.Navigator>
      </BottomSheetModalProvider>
    </NavigationContainer>
  );
};

export * from './stack-param-list';
