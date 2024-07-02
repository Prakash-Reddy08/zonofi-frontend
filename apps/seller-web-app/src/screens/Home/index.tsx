import React, { Suspense, lazy, useEffect, useState, useRef } from 'react';
import { usePushNotificationService } from '@zonofi/seller-utilities';
import {
  dispatch,
  getIsAuthenticated,
  getPushNotificationToken,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  updatePushNotificationToken,
  useAppSelector,
  useUpdateFCMTokenMutation,
  useGetLoggedInUserType,
  AppName,
  DevicePlatform,
} from '@zonofi/seller-rtk-store';
import { Environment, Sounds } from '@zonofi/shared';
import { NotificationPermissionPopUp } from '@zonofi/seller-components';
import { getConfigValue } from '@zonofi/common';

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

const LazyLoadedZonoDigitalHome = lazy(() =>
  import('@zonofi/seller-components').then(({ ZonoDigitalHome }) => ({
    default: ZonoDigitalHome,
  }))
);
export const HomeLayout = () => {
  const userType = useGetLoggedInUserType();
  const isZonoDigital = getConfigValue('ENV') === Environment.ZONO_DIGITAL;
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const pushNotificationToken = useAppSelector(getPushNotificationToken);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const audioRef = useRef(null);

  const userData = useAppSelector(getUserData);
  const [updateFCMToken, updateFCMTokenResponse] = useUpdateFCMTokenMutation();

  const playSound = () => {
    if (audioRef.current) {
      audioRef.current.play();
    }
  };
  const { getClientToken, addMessageListener } =
    usePushNotificationService(playSound);
  const [showRequestPopUp, setShowRequestPopUp] = useState(false);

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
        sellerWorkspaceId: workspaceId,
        // userType === 'distributor'
        //   ? selectedPrincipal?.principalWorkspaceId
        //   : workspaceId,
      });
    }
  };

  const onAllow = () => {
    setShowRequestPopUp(false);
    Notification.requestPermission().then((permission) => {
      if (permission === 'granted') {
        updateToken();
      }
    });
  };

  useEffect(() => {
    if (isZonoDigital && isAuthenticated && pushNotificationToken === '') {
      if (Notification.permission === 'default') {
        setShowRequestPopUp(true);
        // Notification.requestPermission().then(async (permission) => {
        //   if (permission === 'granted') {
        //     updateToken();
        //   }
        // });
      } else if (Notification.permission === 'granted') {
        updateToken();
      }
    }
  }, []);

  useEffect(() => {
    if (Notification.permission === 'granted') {
      updateToken();
    }
  }, [selectedPrincipal]);

  const podEnv = getConfigValue('ENV');

  return (
    <Suspense fallback={<div>Loading...</div>}>
      {podEnv === Environment.PHARM_CONNECT ? (
        userType === 'distributor' ? (
          <LazyLoadedDistributorHome />
        ) : (
          <LazyLoadedCompanyHome />
        )
      ) : podEnv === Environment.ZONO_DIGITAL ? (
        userType === 'distributor' ? (
          <LazyLoadedZonoDigitalHome />
        ) : (
          <LazyLoadedCompanyHome />
        )
      ) : (
        <LazyLoadedHome />
      )}
      <NotificationPermissionPopUp
        show={showRequestPopUp}
        onDeny={() => setShowRequestPopUp(false)}
        onAllow={onAllow}
      />
      <audio ref={audioRef} src={Sounds.notificationSound} preload="auto" />
    </Suspense>
  );
};
