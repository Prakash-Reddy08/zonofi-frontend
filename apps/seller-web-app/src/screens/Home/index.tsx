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
  const { getClientToken, addMessageListener } = usePushNotificationService();

  addMessageListener(globalThis.sellerFirebaseMessaging);

  const updateToken = async () => {
    const clientToken = await getClientToken(
      globalThis.sellerFirebaseMessaging
    );
    if (clientToken !== null) {
      dispatch(updatePushNotificationToken(clientToken));
      updateFCMToken({
        appName: AppName.SELLER,
        token: clientToken,
        userId: userData?.id,
        devicePlatform: DevicePlatform.WEB,
      });
    }
  };

  useEffect(() => {
    if (
      connectedPOD.pod === 'pharmConnect' &&
      isAuthenticated &&
      pushNotificationToken === ''
    ) {
      if (Notification.permission === 'default') {
        Notification.requestPermission().then(async (permission) => {
          if (permission === 'granted') {
            updateToken();
          }
        });
      } else if (Notification.permission === 'granted') {
        updateToken();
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
