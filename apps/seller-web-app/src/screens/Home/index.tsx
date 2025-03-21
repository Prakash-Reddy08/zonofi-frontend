import React, { Suspense, useEffect, useState } from 'react';
import { usePushNotificationService } from '@zonofi/seller-utilities';
import {
  dispatch,
  getIsAuthenticated,
  getPushNotificationToken,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updatePushNotificationToken,
  useAppSelector,
  useUpdateFCMTokenMutation,
  useGetLoggedInUserType,
  AppName,
  DevicePlatform,
  getUserId,
} from '@zonofi/seller-rtk-store';
import {
  CompanyHome,
  NotificationPermissionPopUp,
  ZonoDigitalHome,
} from '@zonofi/seller-components';

declare global {
  interface Window {
    FB2: any;
    fbAsyncInit2: () => void;
  }
}

export const HomeLayout = () => {
  const userType = useGetLoggedInUserType();

  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const pushNotificationToken = useAppSelector(getPushNotificationToken);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const userId = useAppSelector(getUserId);
  const [updateFCMToken] = useUpdateFCMTokenMutation();
  const { getClientToken, addMessageListener } = usePushNotificationService();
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
        userId: userId,
        devicePlatform: DevicePlatform.WEB,
        sellerWorkspaceId: workspaceId,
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
    if (isAuthenticated && pushNotificationToken === '') {
      if (Notification.permission === 'default') {
        setShowRequestPopUp(true);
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

  return (
    <Suspense fallback={<div>Loading...</div>}>
      {userType === 'distributor' ? <ZonoDigitalHome /> : <CompanyHome />}
      <NotificationPermissionPopUp
        show={showRequestPopUp}
        onDeny={() => setShowRequestPopUp(false)}
        onAllow={onAllow}
      />
    </Suspense>
  );
};
