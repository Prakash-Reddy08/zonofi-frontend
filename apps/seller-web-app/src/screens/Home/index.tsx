import React, { Suspense, useEffect, useMemo, useState } from 'react';
import {
  AppName,
  DevicePlatform,
  usePushNotificationService,
} from '@zonofi/common';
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
  getUserId,
  getWorkspaces,
  getWorkspace,
  updateIsJTBDTourActive,
  getTourDataFromFirbase,
  getJTBDDataFromFirebase,
  JTBDTourData,
  NotificationTypeEnum,
} from '@zonofi/seller-rtk-store';
import {
  CompanyHome,
  HomeScreenNew,
  NotificationPermissionPopUp,
  ZonoDigitalHome,
} from '@zonofi/seller-components';
import {
  getTourProgress,
  initializeUserChecklist,
  initializeUserWorkspace,
  fetchJTBDData,
} from '@zonofi/seller-tour-stack';
import { LoadingSpinner, triggerToast } from '@zonofi/shared';

declare global {
  interface Window {
    FB2: any;
    fbAsyncInit2: () => void;
  }
}

export const HomeLayout: React.FC = () => {
  const userType = useGetLoggedInUserType();
  const USER_ID = useAppSelector(getUserId);
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const pushNotificationToken = useAppSelector(getPushNotificationToken);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);
  const jtbdDataFromFirebase = useAppSelector(getJTBDDataFromFirebase);

  const userId = useAppSelector(getUserId);
  const [updateFCMToken] = useUpdateFCMTokenMutation();
  const { getClientToken, addMessageListener } = usePushNotificationService({
    displayNotification: (payload) =>
      triggerToast({
        title: payload?.title,
        body: payload?.body,
        orderId: payload?.orderId,
        inviteId: payload?.inviteId,
        notificationType: payload?.notificationType as NotificationTypeEnum,
        channelId: payload?.channelId || payload?.cId,
        poFileId: payload?.poNumber,
        orderType: payload?.orderType,
      }),
  });
  const [showRequestPopUp, setShowRequestPopUp] = useState(false);
  const [newSellerName, setNewSellerName] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [jtbdData, setJtbdData] = useState<JTBDTourData>(null);

  const workspace = useAppSelector(getWorkspace);
  const workspaces = useAppSelector(getWorkspaces);

  addMessageListener(globalThis.sellerFirebaseMessaging);

  const campaignStepsCompleted = useMemo(() => {
    if (!tourDataFromFirebase || tourDataFromFirebase.length < 1) {
      return true;
    }
    console.log('tourDataFromFirebase: ', tourDataFromFirebase);
    const temp = [...tourDataFromFirebase];
    if (temp && temp?.length !== 0) {
      return temp
        ?.filter((i) => [7, 8].includes(i?.order))
        ?.every((i) => i?.status === 'completed');
    }
    return false;
  }, [tourDataFromFirebase]);

  const events = useMemo(
    () =>
      jtbdData?.groups?.flatMap((group) =>
        group?.items?.map((item) => item?.event)
      ),
    [jtbdData]
  );

  const showHomeScreenTour = useMemo(() => {
    if (workspace && workspaces && USER_ID) {
      console.log('workspaces response : ', workspace);
      setNewSellerName(workspace?.spaceName);
      if (
        workspaces?.[0]?.isSelfService &&
        workspaces?.[0]?.isSellerTeamOwner &&
        !campaignStepsCompleted &&
        isAuthenticated
      ) {
        return true;
      }
    }
    return false;
  }, [workspace, workspaces, USER_ID, campaignStepsCompleted, isAuthenticated]);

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
    const data = jtbdDataFromFirebase?.[0];
    const jtbdData = {
      title: data?.title,
      groups: data?.groups?.map((group) => {
        return {
          title: group?.title,
          order: group?.order,
          items: group?.items?.map((item) => {
            return {
              title: item?.title,
              event: item?.event,
              order: item?.order,
              stepId: item?.stepId,
              tooltipConfig: item?.tooltipConfig,
              navigateUrl: item?.navigateUrl,
            };
          }),
        };
      }),
    };
    setJtbdData(jtbdData);
  }, [jtbdDataFromFirebase]);

  useEffect(() => {
    if (Notification.permission === 'granted') {
      updateToken();
    }
  }, [selectedPrincipal]);

  useEffect(() => {
    if (['principal', 'cfa'].includes(userType)) {
      const fetchData = async () => {
        try {
          await initializeUserChecklist(userId);
          await initializeUserWorkspace(userId);
          fetchJTBDData();
          setIsLoading(false);
          console.log('fetching data for tour from firebase');
          getTourProgress();
        } catch (error) {
          console.error('Error fetching data:', error);
          setIsLoading(false);
          getTourProgress();
          fetchJTBDData();
        }
      };

      fetchData();
      console.log('making tour false in useChecklistCard for home-screen');
      dispatch(updateIsJTBDTourActive(false));
    }
  }, []);

  return (
    <Suspense
      fallback={
        <div className="app-loading">
          <LoadingSpinner size={'large'} />
        </div>
      }
    >
      {userType === 'distributor' ? (
        <ZonoDigitalHome />
      ) : showHomeScreenTour ? (
        <HomeScreenNew newSellerName={newSellerName} isLoading={isLoading} />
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
