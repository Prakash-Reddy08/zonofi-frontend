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
  useLazyGetOnboardingStatusQuery,
  QueryBizUserResponse,
  useLazyGetWorkspaceQuery,
  getWorkspaces,
} from '@zonofi/seller-rtk-store';
import {
  CompanyHome,
  HomeScreenNew,
  NotificationPermissionPopUp,
  ZonoDigitalHome,
} from '@zonofi/seller-components';
import usertour from 'usertour.js';
import { useHome } from './useHome';

declare global {
  interface Window {
    FB2: any;
    fbAsyncInit2: () => void;
  }
}

export const HomeLayout = () => {
  const {
    handleUpdate,
    checklistItem,
    sessionId,
    emitChecklistEvents,
    cachedChecklistItems,
    setCachedChecklistItems,
    stepStates,
    setStepStates,
    userID,
  } = useHome();

  const userType = useGetLoggedInUserType();
  const USER_ID = useAppSelector(getUserId);

  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const pushNotificationToken = useAppSelector(getPushNotificationToken);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const userId = useAppSelector(getUserId);
  const [updateFCMToken] = useUpdateFCMTokenMutation();
  const { getClientToken, addMessageListener } = usePushNotificationService();
  const [showRequestPopUp, setShowRequestPopUp] = useState(false);
  const [newSellerName, setNewSellerName] = useState<string>('');

  const [usertourUserData, setUsertourUserdata] = useState<any>({});
  const [newHomeScreen, setNewHomeScreen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const workspaces = useAppSelector(getWorkspaces);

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

  useEffect(() => {
    if (process.env.NX_APP_ENV === 'QA' && USER_ID && USER_ID.length > 0) {
      usertour.init(process.env.NX_USERTOUR_ENV_TOKEN_QA);
      console.log('triggered');
      console.log(
        'USER_ID, NX_ENV, token : ',
        USER_ID,
        process.env.NX_APP_ENV,
        process.env.NX_USERTOUR_ENV_TOKEN_QA
      );
      if (isAuthenticated) {
        usertour.identify(USER_ID).then((res) => {
          console.log('usertour identify response : ', res);
          console.log(
            'usertour is user identified : ',
            usertour.isIdentified()
          );
        });
      }
    } else {
      usertour.init(process.env.NX_USERTOUR_ENV_TOKEN_PROD);
      console.log('triggered prod');
      console.log(
        'USER_ID, NX_ENV, token : ',
        USER_ID,
        process.env.NX_APP_ENV,
        process.env.NX_USERTOUR_ENV_TOKEN_PROD
      );
      if (isAuthenticated) {
        usertour.identify(USER_ID).then((res) => {
          console.log('usertour indentify response : ', res);
        });
      }
      console.log('usertour is user identified : ', usertour.isIdentified());
    }
  }, [USER_ID]);

  useEffect(() => {
    if (workspaces) {
      console.log('workspaces response : ', workspaces);
      setNewSellerName(workspaces?.[0]?.businessDetails?.companyName);
      const shouldNewHomePageBeRendered =
        workspaces?.[0]?.isSelfService && workspaces?.[0]?.isSellerTeamOwner;
      if (shouldNewHomePageBeRendered) {
        setNewHomeScreen(true);
      } else {
        setNewHomeScreen(false);
      }
    }
  }, [workspaces]);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      {userType === 'distributor' ? (
        <ZonoDigitalHome />
      ) : newHomeScreen ? (
        <HomeScreenNew
          onClick={handleUpdate}
          checklistItem={checklistItem}
          sessionId={sessionId}
          emitChecklistEvents={emitChecklistEvents}
          newSellerName={newSellerName}
          cachedChecklistItems={cachedChecklistItems}
          setCachedChecklistItems={setCachedChecklistItems}
          stepStates={stepStates}
          setStepStates={setStepStates}
          userId={userID}
        />
      ) : (
        <CompanyHome />
      )}
      <NotificationPermissionPopUp
        show={showRequestPopUp}
        onDeny={() => setShowRequestPopUp(false)}
        onAllow={onAllow}
      />
    </Suspense>
  );
};
