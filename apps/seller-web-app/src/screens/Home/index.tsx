import React, { Suspense, lazy, useEffect } from 'react';
import {
  useGetConnectedPOD,
  useGetLoggedInUserType,
  usePushNotificationService,
} from '@zonofi/seller-utilities';
import {
  dispatch,
  getIsAuthenticated,
  getPushNotificationToken,
  getToken,
  getUserData,
  updatePushNotificationToken,
  useAppSelector,
  useUpdateFCMTokenMutation,
} from '@zonofi/seller-rtk-store';
import { AppName, DevicePlatform } from '@zonofi/shared';

const LazyLoadedDistributorHome = lazy(() =>
  import('@zonofi/seller-components').then(({ DistributorHome }) => ({
    default: DistributorHome,
  }))
);
const LazyLoadedCompanyHome = lazy(() =>
  import('@zonofi/seller-components').then(({ CompanyHome }) => ({
    default: CompanyHome,
  }))
);

const LazyLoadedHome = lazy(() =>
  import('@zonofi/seller-components').then(({ Home }) => ({
    default: Home,
  }))
);

export const HomeLayout = () => {
  const userType = useGetLoggedInUserType();
  const connectedPOD = useGetConnectedPOD();
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const pushNotificationToken = useAppSelector(getPushNotificationToken);
  const userData = useAppSelector(getUserData);
  const [updateFCMToken, updateFCMTokenResponse] = useUpdateFCMTokenMutation();
  const {
    initializeFirebaseApp,
    getMessagingConfig,
    getClientToken,
    // addMessageListener,
    messaging,
  } = usePushNotificationService();

  useEffect(() => {
    initializeFirebaseApp();
  }, []);

  // useEffect(() => {
  //   addMessageListener();
  // }, [messaging]);

  useEffect(() => {
    if (
      connectedPOD.pod === 'pharmConnect' &&
      isAuthenticated &&
      pushNotificationToken === ''
    ) {
      getMessagingConfig();
      console.log(
        'checking notification permission: ',
        Notification.permission
      );
      if (Notification.permission === 'default') {
        console.log('requesting permission');
        Notification.requestPermission().then(async (permission) => {
          if (permission === 'granted') {
            console.log('granted');
            const clientToken = getClientToken && (await getClientToken());
            console.log('clientToken: ', clientToken);
            if (clientToken !== null) {
              dispatch(updatePushNotificationToken(clientToken));
              updateFCMToken({
                appName: AppName.SELLER,
                token: clientToken,
                userId: userData?.id,
                devicePlatform: DevicePlatform.WEB,
              });
            }
          }
        });
      } else if (Notification.permission === 'granted') {
        getClientToken &&
          getClientToken().then((clientToken: string) => {
            console.log('clientToken: ', clientToken);
            if (clientToken !== null) {
              dispatch(updatePushNotificationToken(clientToken));
              updateFCMToken({
                appName: AppName.SELLER,
                token: clientToken,
                userId: userData?.id,
                devicePlatform: DevicePlatform.WEB,
              });
            }
          });
      }
    }
  }, []);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      {connectedPOD.pod === 'pharmConnect' ? (
        userType === 'distributor' ? (
          <LazyLoadedDistributorHome />
        ) : (
          <LazyLoadedCompanyHome />
        )
      ) : (
        <LazyLoadedHome />
      )}
    </Suspense>
  );
};
